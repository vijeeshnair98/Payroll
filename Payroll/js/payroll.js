document.getElementById("payrollForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const formData = new FormData(this);
    const payrollData = {};

    formData.forEach((value, key) => {
        payrollData[key] = value;
    });

    // Calculate total salary
    payrollData.totalSalary = 
        (parseFloat(payrollData.basicSalary) + parseFloat(payrollData.additions)) 
        - parseFloat(payrollData.deductions);

    // Save to localStorage
    localStorage.setItem("payrollData", JSON.stringify(payrollData));

    alert("Payroll data saved! Go to Payslip page to view.");
    window.location.href = "payslip.html";
});
