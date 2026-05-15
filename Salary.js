let inputbaseSalary = prompt('Nhập lương cơ bản: ');
if (inputbaseSalary === null || inputbaseSalary.trim()===""){
    alert('Bạn đã hủy nhập lương cơ bản');
} else {
    let inputoverTimeHours = prompt('Nhập số giờ tăng ca: ');
    if (inputoverTimeHours === null || inputoverTimeHours.trim()===""){
        alert('Bạn đã hủy nhập giờ tăng ca');
    } else {
        let baseSalary = parseFloat(inputbaseSalary);
        let overTimeHours = parseFloat(inputoverTimeHours);
        const taxRate = 0.2;
        const bonusRate = 1.5;
        if (baseSalary <= 0 || overTimeHours <= 0 || isNaN(baseSalary) || isNaN(overTimeHours)){
            alert('vui lòng nhập lương cơ bản và giờ tăng ca lớn hơn 0');
            document.getElementById('baseSalary').innerHTML='Lương cơ bản: '
            document.getElementById('overTimeHours').innerHTML='Số giờ tăng ca: '
            document.getElementById('bonusRate').innerHTML='Hệ số: ' + bonusRate
            document.getElementById('taxRate').innerHTML=' Hệ số thuế: ' + taxRate
            document.getElementById('finalSalary').innerHTML="Lương thực nhận: 404! Not Found!!!!";
        } else {
            let finalSalary = (baseSalary + overTimeHours*bonusRate) - baseSalary*taxRate;
            document.getElementById('baseSalary').innerHTML='Lương cơ bản: ' + baseSalary;
            document.getElementById('overTimeHours').innerHTML='Số giờ tăng ca: ' + overTimeHours;
            document.getElementById('bonusRate').innerHTML='Hệ số: ' + bonusRate;
            document.getElementById('taxRate').innerHTML=' Hệ số thuế: ' + taxRate;
            document.getElementById('finalSalary').innerHTML="Lương thực nhận: " + finalSalary;
        }}}