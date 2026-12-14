// Playwright entry point shared by the CLI and the interactive Chromium renderer.
async function render(browser, root, output, slides, scale = 2) {
  const context = await browser.newContext({viewport: {width:1920, height:1080}, deviceScaleFactor:scale})
  try {
    const page = await context.newPage()
    const open = async name => {
      await page.goto('file://' + encodeURI(root + '/' + name))
      await page.evaluate(() => document.fonts.ready)
      const issues = await page.evaluate(() => {
        const problems = []
        for (const section of document.querySelectorAll('section')) {
          const number = Number(section.querySelector('footer b').textContent.split('/')[0])
          const expected = number===1 || number===13 ? '' :
            (number>=3 && number<=10 ? 'Reference architecture' : 'Method')+' · illustrative'
          if ((section.querySelector('.chip')?.textContent || '') !== expected) problems.push('Chip '+number)
          if (section.querySelector('footer span')?.textContent !==
              'Mohamad Hazeem · Pre-Sales & Solution Architecture Portfolio') problems.push('Footer '+number)
          const sizes = new Set()
          const blocks = []
          const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT)
          while (walker.nextNode()) {
            const node = walker.currentNode
            if (!node.textContent.trim() || node.parentElement.closest('svg')) continue
            sizes.add(getComputedStyle(node.parentElement).fontSize)
            const range = document.createRange()
            range.selectNodeContents(node)
            for (const rect of range.getClientRects()) blocks.push([rect,node.textContent.slice(0,28),node.parentElement.closest('.hero h1')])
          }
          if (sizes.size > 4) problems.push('Font sizes '+[...sizes].join(', '))
          for (const image of section.querySelectorAll('img:not(.art),.glyph')) {
            blocks.push([image.getBoundingClientRect(),image.getAttribute('src') || 'symbol'])
          }
          const bounds = section.getBoundingClientRect()
          for (const [j,[a,t,heading]] of blocks.entries()) {
            if (a.left<bounds.left || a.right>bounds.right || a.top<bounds.top || a.bottom>bounds.bottom)
              problems.push('Off page '+t)
            for (const [b,u,otherHeading] of blocks.slice(j+1)) {
              // The two display lines share leading. Their font boxes include unused ascender space.
              if (heading && heading === otherHeading) continue
              if (Math.min(a.right,b.right)-Math.max(a.left,b.left)>3 &&
                  Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>5)
                problems.push('Check overlap '+t+' / '+u)
            }
          }
        }
        for (const img of document.images) if (!img.complete || !img.naturalWidth) problems.push(img.src)
        for (const el of document.querySelectorAll('section *:not(svg,svg *)')) {
          const rect = el.getBoundingClientRect()
          if (!rect.width) continue
          if (el.clientHeight && (el.scrollHeight > el.clientHeight + 3 || el.scrollWidth > el.clientWidth + 3))
            problems.push([el.className,el.textContent.trim().slice(0,30),el.scrollWidth-el.clientWidth,el.scrollHeight-el.clientHeight])
          if ([...el.childNodes].some(n=>n.nodeType===3 && n.textContent.trim())) {
            const detail = el.closest('small,.secondary')
            const min = el.closest('h1') ? 56 : el.closest('main') ? (detail ? 24 : 28) : 20
            if (parseFloat(getComputedStyle(el).fontSize)<min) problems.push('Small text '+el.textContent)
          }
        }
        return problems
      })
      return issues
    }
    const report = {}
    for (const slug of slides) {
      const issues = await open('slides/'+slug+'.html')
      if (issues.length) report[slug] = issues
      await page.screenshot({path:output+'/'+slug+'.png'})
    }
    if (scale===2 && slides.length===13) {
      await page.emulateMedia({media:'print'})
      const issues = await open('index.html')
      if (issues.length) report.index = issues
      await page.pdf({path:output+'/Mohamad-Hazeem-Solution-Architecture-Portfolio.pdf',preferCSSPageSize:true,printBackground:true})
    }
    return report
  } finally {
    await context.close()
  }
}

// CLI
async function run() {
  const {chromium} = require('playwright')
  const [output, ...files] = process.argv.slice(2)
  const slugs = files.map(file => require('node:path').basename(file, '.html'))
  const browser = await chromium.launch(process.env.CHROME ? {executablePath:process.env.CHROME} : {})
  try {
    const issues = await render(browser, __dirname, output, slugs)
    if (Object.keys(issues).length) throw new Error(JSON.stringify(issues, null, 2))
  } finally {
    await browser.close()
  }
}
if (require.main === module) run().catch(error => { console.error(error); process.exitCode = 1 })
