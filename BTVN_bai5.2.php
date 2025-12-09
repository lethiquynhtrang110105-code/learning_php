<!DOCTYPE html>
<html lang="vi">
<head>
    <meta charset="UTF-8">
    <title>In số từ 1 đến 100</title>
</head>
<body>

<?php
for ($i = 1; $i <= 100; $i++) {

    if ($i % 2 == 0) {
        // Số chẵn: in đậm, màu đỏ
        echo "<b><span style='color:red;'>$i</span></b> ";
    } else {
        // Số lẻ: in nghiêng, màu xanh
        echo "<i><span style='color:green;'>$i</span></i> ";
    }
}
?>

</body>
</html>
