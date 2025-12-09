document.getElementById("btnSubmit").addEventListener("click", function () {
    let fullname = document.getElementById("fullname").value;
    let email = document.getElementById("email").value;
    let province = document.getElementById("province").value;
    let note = document.getElementById("note").value;

    console.log(`${fullname}; ${email}; ${province}; ${note}`);
});
