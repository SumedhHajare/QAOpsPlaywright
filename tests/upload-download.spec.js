const ExcelJs = require('exceljs');
const { test, expect } = require('@playwright/test');

async function writeExcelTest(searchText, replaceText, change, filePath) {

    const workbook = new ExcelJs.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet("Sheet1"); // ✅ Fix case

    if (!worksheet) {
        console.log("Sheet not found");
        return;
    }

    const output = await readExcel(worksheet, searchText);

    if (output.row === -1) {
        console.log("Text not found in Excel");
        return;
    }

    const cell = worksheet.getCell(output.row, output.column + change.colChange);
    cell.value = replaceText;

    await workbook.xlsx.writeFile(filePath);
    console.log("Excel updated successfully ✅");
}

async function readExcel(worksheet, searchText) {
    let output = { row: -1, column: -1 };

    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value === searchText) {
                console.log("Found at:", rowNumber, colNumber);
                output.row = rowNumber;
                output.column = colNumber;
            }
        });
    });

    return output;
}

// writeExcelTest("Mango",350,{rowChange:0,colChange:2},"C:\\Users\\lenovo\\OneDrive\\Desktop\\Playwrite\\ExcelDownloadTest.xlsx");
test("Upload download excel validation", async ({ page }) => {
    const textSearch = 'Mango';
    const updatedValue = '350';
    await page.goto("https://rahulshettyacademy.com/upload-download-test/index.html");
    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    await downloadPromise;
    const download = await downloadPromise;

    const filePath = "C:\\Users\\lenovo\\Downloads\\download.xlsx";
    await download.saveAs(filePath); // 🔥 THIS LINE IS MISSING
    await writeExcelTest(textSearch, updatedValue, { rowChange: 0, colChange: 2 }, filePath);
    // await page.locator("#fileinput").setInputFiles(filePath);
    // await writeExcelTest(textSearch, updatedValue, { rowChange: 0, colChange: 2 }, "C:\\Users\\lenovo\\Downloads\\download.xlsx");
    await page.locator("#fileinput").click();
    await page.locator("#fileinput").setInputFiles("C:\\Users\\lenovo\\Downloads\\download.xlsx");
    const textlocator = page.getByText(textSearch);
    const desiredRow =  page.getByRole('row').filter({ has: textlocator });
    expect(desiredRow.locator("#cell-4-undefined")).toContainText(updatedValue);
})