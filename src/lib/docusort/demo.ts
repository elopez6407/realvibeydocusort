import JSZip from "jszip";
import type { IncomingFile } from "./pipeline.ts";

function xmlEscape(s: string): string {
  return s.replace(/&/g, "&").replace(/</g, "<").replace(/>/g, ">");
}

async function docx(name: string, paragraphs: string[]): Promise<File> {
  const zip = new JSZip();
  zip.file(
    "[Content_Types].xml",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`,
  );
  zip.file(
    "_rels/.rels",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`,
  );
  const body = paragraphs
    .map((p) => `<w:p><w:r><w:t xml:space="preserve">${xmlEscape(p)}</w:t></w:r></w:p>`)
    .join("");
  zip.file(
    "word/document.xml",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>${body}<w:sectPr/></w:body></w:document>`,
  );
  const blob = await zip.generateAsync({ type: "blob" });
  return new File([blob], name, {
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    lastModified: Date.parse("2026-08-12T12:00:00Z"),
  });
}

async function xlsx(name: string, rows: string[][]): Promise<File> {
  const zip = new JSZip();
  const strings = rows.flat();
  zip.file(
    "[Content_Types].xml",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/>
</Types>`,
  );
  zip.file(
    "_rels/.rels",
    `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`,
  );
  zip.file(
    "xl/workbook.xml",
    `<?xml version="1.0" encoding="UTF-8"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Sheet1" sheetId="1" r:id="rId1"/></sheets></workbook>`,
  );
  zip.file(
    "xl/_rels/workbook.xml.rels",
    `<?xml version="1.0"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/></Relationships>`,
  );
  const sis = strings.map((s) => `<si><t>${xmlEscape(s)}</t></si>`).join("");
  zip.file(
    "xl/sharedStrings.xml",
    `<?xml version="1.0"?><sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" count="${strings.length}" uniqueCount="${strings.length}">${sis}</sst>`,
  );
  zip.file(
    "xl/worksheets/sheet1.xml",
    `<?xml version="1.0"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData/></worksheet>`,
  );
  const blob = await zip.generateAsync({ type: "blob" });
  return new File([blob], name, {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    lastModified: Date.parse("2026-09-02T12:00:00Z"),
  });
}

function textFile(name: string, body: string, modified = "2026-07-01T12:00:00Z"): File {
  return new File([body], name, { type: "text/plain", lastModified: Date.parse(modified) });
}

function csvFile(name: string, body: string): File {
  return new File([body], name, { type: "text/csv", lastModified: Date.parse("2026-06-15T12:00:00Z") });
}

function pngFile(name: string): File {
  const bytes = Uint8Array.from(
    atob("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=="),
    (c) => c.charCodeAt(0),
  );
  return new File([bytes], name, { type: "image/png", lastModified: Date.parse("2026-04-04T12:00:00Z") });
}

export async function createSampleFolder(): Promise<{ name: string; incoming: IncomingFile[] }> {
  const invoiceRows = [
    ["Invoice", "Electrical work completed during August 2026"],
    ["Vendor", "Harbor Line Electric"],
    ["Project", "Project Alpha"],
    ["Amount due", "4820.00"],
    ["Bill to", "Facilities"],
  ];
  const budgetRows = [
    ["2026 quarterly budget report for Project Alpha"],
    ["Fiscal year", "2026"],
    ["Q3 forecast", "120000"],
    ["Construction project", "North hall"],
  ];

  const files: IncomingFile[] = [
    {
      relativePath: "Documents/Document1.docx",
      file: await docx("Document1.docx", [
        "This report provides the projected budget for the 2026 construction project.",
        "Project Alpha Q3 budget report for facilities and construction.",
        "Fiscal year 2026. Executive summary of spend versus forecast.",
      ]),
    },
    {
      relativePath: "Documents/Final_Final.docx",
      file: await docx("Final_Final.docx", [
        "Project Alpha Final Report",
        "This report summarizes deliverables, milestones, and remaining work for Project Alpha.",
        "Prepared for the steering committee, August 2026.",
      ]),
    },
    {
      relativePath: "Documents/invoice.xlsx",
      file: await xlsx("invoice.xlsx", invoiceRows),
    },
    {
      relativePath: "Documents/IMG_2031.png",
      file: pngFile("IMG_2031.png"),
    },
    {
      relativePath: "Documents/report_v2.docx",
      file: await docx("report_v2.docx", [
        "Project Alpha Report v2",
        "Updated findings after the July review. Budget data attached separately.",
      ]),
    },
    {
      relativePath: "Documents/random.txt",
      file: textFile("random.txt", "asdf notes to self buy milk"),
    },
    {
      relativePath: "Documents/Scan_003.txt",
      file: textFile(
        "Scan_003.txt",
        "Rhode Island vehicle registration renewal notice\nPlate: 832-RI\nRenew by September 2026\nMotor vehicle registration.",
      ),
    },
    {
      relativePath: "Documents/IMG_48291.docx",
      file: await docx("IMG_48291.docx", [
        "Invoice for electrical work completed during August 2026.",
        "Amount due $1,240. Remit to Harbor Line Electric. Net 30.",
      ]),
    },
    {
      relativePath: "Documents/resume_draft.txt",
      file: textFile(
        "resume_draft.txt",
        "Curriculum Vitae\nJordan Hale\nExperience in records management and office administration.\nSkills: Excel, reporting, payroll support.",
      ),
    },
    {
      relativePath: "Documents/syllabus_fall.txt",
      file: textFile(
        "syllabus_fall.txt",
        "University course syllabus\nHIST 210 — Archives and Memory\nProfessor Ellis\nAssignment calendar for Fall 2026 lectures.",
      ),
    },
    {
      relativePath: "Documents/budget_q3.xlsx",
      file: await xlsx("budget_q3.xlsx", budgetRows),
    },
    {
      relativePath: "Documents/copy_of_invoice.xlsx",
      file: await xlsx("copy_of_invoice.xlsx", invoiceRows),
    },
    {
      relativePath: "Documents/old reports/Report Final Final.docx",
      file: await docx("Report Final Final.docx", [
        "Project Alpha Final Report",
        "This report summarizes deliverables for Project Alpha.",
      ]),
    },
    {
      relativePath: "Documents/hr/onboarding_checklist.txt",
      file: textFile(
        "onboarding_checklist.txt",
        "Employee onboarding checklist\nBenefits enrollment, payroll setup, offer letter signed.",
      ),
    },
    {
      relativePath: "Documents/pii_example.txt",
      file: textFile(
        "pii_example.txt",
        [
          "Personnel worksheet (sample)",
          "Name: Alex Rivera",
          "Possible SSN: 078-05-1120",
          "Email: alex.rivera@example.com",
          "Phone: 401-555-0199",
          "This file is synthetic demo data.",
        ].join("\n"),
      ),
    },
    {
      relativePath: "Documents/contract_draft.docx",
      file: await docx("contract_draft.docx", [
        "Service Agreement",
        "This contract is entered into by the party of the first part.",
        "Terms and conditions. The contractor shall indemnify the client.",
        "Project Alpha facilities work.",
      ]),
    },
    {
      relativePath: "Documents/notes/agenda.txt",
      file: textFile("agenda.txt", "Staff memo and meeting agenda. Minutes from last policy review."),
    },
    {
      relativePath: "Documents/malware_note.exe",
      file: new File(["MZ"], "malware_note.exe", { type: "application/octet-stream" }),
    },
    {
      relativePath: "Documents/archive.zip",
      file: new File(["PK"], "archive.zip", { type: "application/zip" }),
    },
  ];

  return { name: "Documents", incoming: files };
}
