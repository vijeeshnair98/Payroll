window.onload = function () {
    const payrollData = JSON.parse(localStorage.getItem("payrollData"));

    if (!payrollData) {
        alert("No payroll data found! Please fill Payroll form first.");
        window.location.href = "payroll.html";
        return;
    }

    document.getElementById("empName").textContent = payrollData.employeeName;
    document.getElementById("empRole").textContent = payrollData.role;
    document.getElementById("empId").textContent = payrollData.employeeId;
    document.getElementById("empDate").textContent = payrollData.date;

    document.getElementById("workingDays").textContent = payrollData.workingDays;
    document.getElementById("presentDays").textContent = payrollData.presentDays;
    document.getElementById("leaveDays").textContent = payrollData.leaveDays;
    document.getElementById("basicSalary").textContent = payrollData.basicSalary;
    document.getElementById("additions").textContent = payrollData.additions;
    document.getElementById("deductions").textContent = payrollData.deductions;
    document.getElementById("totalSalary").textContent = payrollData.totalSalary;
};

// Save function
function savePayslip() {
    alert("Payslip saved successfully!");
}

// Download as PDF
function downloadPDF() {
    alert("Downloading payslip as PDF...");
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.text("Employee Payslip", 14, 20);

    const payrollData = JSON.parse(localStorage.getItem("payrollData"));

    let y = 30;
    for (let key in payrollData) {
        doc.text(`${key}: ${payrollData[key]}`, 14, y);
        y += 8;
    }

    doc.save("payslip.pdf");
    doc.downloadPDF("payslip.pdf");
    alert("Payslip downloaded as PDF!");

}
