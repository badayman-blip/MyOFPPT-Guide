import html2canvas from 'html2canvas'
import { jsPDF } from 'jspdf'

const A4_WIDTH_PX = 794 // 210mm @ 96dpi

const renderHidden = (markup) => {
  const wrapper = document.createElement('div')
  wrapper.style.position = 'fixed'
  wrapper.style.top = '-10000px'
  wrapper.style.left = '0'
  wrapper.style.width = `${A4_WIDTH_PX}px`
  wrapper.style.padding = '48px'
  wrapper.style.background = '#ffffff'
  wrapper.style.color = '#0f2c4a'
  wrapper.style.fontFamily = "'Cairo', 'Tajawal', 'Segoe UI', sans-serif"
  wrapper.style.direction = 'rtl'
  wrapper.style.textAlign = 'right'
  wrapper.style.lineHeight = '1.7'
  wrapper.style.fontSize = '14px'
  wrapper.innerHTML = markup
  document.body.appendChild(wrapper)
  return wrapper
}

const exportElement = async (node, filename) => {
  const canvas = await html2canvas(node, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
  })
  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF({ unit: 'pt', format: 'a4' })
  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const imgWidth = pageWidth
  const imgHeight = (canvas.height * imgWidth) / canvas.width

  let heightLeft = imgHeight
  let position = 0
  pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
  heightLeft -= pageHeight
  while (heightLeft > 0) {
    position = heightLeft - imgHeight
    pdf.addPage()
    pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight)
    heightLeft -= pageHeight
  }
  pdf.save(filename)
}

const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

const renderSection = (title, body) => {
  if (!body) return ''
  const html = escapeHtml(body).replace(/\n/g, '<br/>')
  return `
    <section style="margin-top:18px;padding-top:14px;border-top:1px solid #e5edf6;">
      <h2 style="font-size:15px;font-weight:800;color:#11549b;margin:0 0 8px;">${title}</h2>
      <div style="white-space:pre-wrap;">${html}</div>
    </section>
  `
}

export const generateCvPdf = async (values) => {
  const initials = (values.name || 'CV').trim().slice(0, 2)
  const markup = `
    <header style="display:flex;align-items:center;gap:18px;border-bottom:3px solid #1d87e4;padding-bottom:18px;">
      <div style="width:64px;height:64px;border-radius:18px;background:linear-gradient(135deg,#11549b,#f68b1f);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:22px;">${escapeHtml(initials)}</div>
      <div style="flex:1;">
        <h1 style="margin:0;font-size:26px;font-weight:800;color:#11549b;">${escapeHtml(values.name || 'CV')}</h1>
        <p style="margin:6px 0 0;color:#3f5d80;font-size:13px;">CV généré via MyOFPPT Guide · دليلي OFPPT</p>
      </div>
    </header>
    ${renderSection('Formation', values.formation)}
    ${renderSection('Compétences', values.skills)}
    ${renderSection('Expériences', values.experience)}
    ${renderSection('Langues', values.languages)}
    ${renderSection('Certificats', values.certificates)}
  `
  const node = renderHidden(markup)
  try {
    await exportElement(node, `${(values.name || 'MyOFPPT-CV').replace(/\s+/g, '_')}.pdf`)
  } finally {
    node.remove()
  }
}

export const generateLetterPdf = async (values) => {
  const markup = `
    <header style="border-bottom:3px solid #f68b1f;padding-bottom:14px;">
      <p style="margin:0;color:#f68b1f;font-weight:800;font-size:13px;">Lettre de motivation · ${escapeHtml(values.target || '')}</p>
      <h1 style="margin:8px 0 0;font-size:24px;font-weight:800;color:#11549b;">${escapeHtml(values.filiere || '')}</h1>
    </header>
    <section style="margin-top:24px;white-space:pre-wrap;font-size:14px;line-height:2;">${escapeHtml(values.content || '').replace(/\n/g, '<br/>')}</section>
    <footer style="margin-top:32px;color:#7a8aa1;font-size:12px;">MyOFPPT Guide · دليلي OFPPT</footer>
  `
  const node = renderHidden(markup)
  try {
    await exportElement(node, `MyOFPPT-Lettre-${(values.target || 'motivation')}.pdf`)
  } finally {
    node.remove()
  }
}
