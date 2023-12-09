module.exports = {
  pdf_options: {
    format: "a4",
    margin: "20mm",
    printBackground: true,
    headerTemplate: `<div></div>`,
    footerTemplate: `
      <div style="width: 100%; padding: 10mm 20mm; margin: 0; font-family: Arial, Helvetica, sans-serif; font-size: 16px; display: flex; justify-content: end">
        <span>page <span class='pageNumber'></span> of <span class='totalPages'></span></span>
      </div>
    `,
  },
  css: `
    * {
      font-size: 16px;
      font-family: Arial, Helvetica, sans-serif;
    }
  `,
};
