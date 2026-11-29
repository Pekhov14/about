import puppeteer from 'puppeteer-core'
import {existsSync} from 'node:fs'
import {mkdir, readFile, writeFile} from 'node:fs/promises'
import {dirname, resolve} from 'node:path'
import {fileURLToPath} from 'node:url'

const projectRoot = fileURLToPath(new URL('..', import.meta.url))
const configPath = resolve(projectRoot, 'cv.config.json')

function resolveChrome() {
    if (process.env.CHROME_PATH) {
        return process.env.CHROME_PATH
    }

    const candidates = [
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
        '/usr/bin/google-chrome',
        '/usr/bin/chromium',
        '/usr/bin/chromium-browser',
    ]

    const found = candidates.find((candidate) => existsSync(candidate))
    if (!found) {
        throw new Error(
            'Chrome not found. Set CHROME_PATH or install Google Chrome/Chromium.',
        )
    }

    return found
}

function resolveUrl(rawUrl) {
    if (!process.env.CV_BASE_URL) {
        return rawUrl
    }

    const target = new URL(rawUrl)
    const base = new URL(process.env.CV_BASE_URL)
    return new URL(`${target.pathname}${target.search}`, base).toString()
}

async function assertPageIsAvailable(url) {
    try {
        const response = await fetch(url, {
            method: 'HEAD',
            signal: AbortSignal.timeout(5000),
        })
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`)
        }
    } catch (error) {
        throw new Error(
            `Cannot open ${url}: ${error.message}. Start the site first with npm run dev.`,
        )
    }
}

const config = JSON.parse(await readFile(configPath, 'utf8'))
const browser = await puppeteer.launch({
    executablePath: resolveChrome(),
    headless: true,
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
})

try {
    for (const target of config.targets) {
        const url = resolveUrl(target.url)
        await assertPageIsAvailable(url)

        const page = await browser.newPage()
        await page.setViewport({width: 960, height: 1280, deviceScaleFactor: 1})

        try {
            await page.goto(url, {waitUntil: 'networkidle0'})
            await page.waitForSelector(config.selector)
            await page.evaluate(() => document.fonts.ready.then(() => true))

            const dimensions = await page.evaluate((selector) => {
                const element = document.querySelector(selector)
                const rect = element.getBoundingClientRect()
                return {
                    width: rect.width,
                    height: rect.height,
                    top: rect.top + window.scrollY,
                }
            }, config.selector)

            // Detach the selected block into an empty page wrapper with its
            // original width. This avoids min-height/padding of the site layout
            // creating an extra blank page in the PDF.
            await page.evaluate((selector, width) => {
                const element = document.querySelector(selector)
                document.documentElement.removeAttribute('data-theme')
                element.style.boxShadow = 'none'
                element.style.marginTop = '0'

                const wrapper = document.createElement('div')
                wrapper.style.width = `${width}px`
                wrapper.style.margin = '0'
                wrapper.appendChild(element)

                document.body.innerHTML = ''
                document.body.style.margin = '0'
                document.body.appendChild(wrapper)
            }, config.selector, dimensions.width)

            await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 1000)))
            await page.emulateMediaType('print')

            const paperWidthIn = dimensions.width / 96 + 0.5
            const paperHeightIn = dimensions.height / 96 + 0.5
            console.log(
                `CV: ${dimensions.width.toFixed(0)}x${dimensions.height.toFixed(0)}px, paper: ${paperWidthIn.toFixed(2)}x${paperHeightIn.toFixed(2)}in`,
            )

            const pdf = await page.pdf({
                width: `${paperWidthIn}in`,
                height: `${paperHeightIn}in`,
                margin: {top: 0, right: 0, bottom: 0, left: 0},
                printBackground: true,
                scale: 1.1,
            })

            const outputPath = resolve(projectRoot, target.output)
            await mkdir(dirname(outputPath), {recursive: true})
            await writeFile(outputPath, pdf)

            console.log(`Saved ${target.output} from ${url}`)
        } finally {
            await page.close()
        }
    }
} finally {
    await browser.close()
}
