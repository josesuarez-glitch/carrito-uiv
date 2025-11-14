<?php
        $nombre = $_POST['nombre'] ?? '';
        $apellido = $_POST['apellido'] ?? '';
        $edad = $_POST['edad'] ?? '';
        $peso = $_POST['peso'] ?? '';
        $talla = $_POST['talla'] ?? '';
        $imc_js = $_POST['imc'] ?? '';
?>

<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Parametros IMC</title>
</head>
<body>
    <h2>Parametros recibidos</h2>
    <p><strong>Nombre:</strong> <?= htmlspecialchars(string: $nombre) ?></p>
    <p><strong>Apellido:</strong> <?= htmlspecialchars(string: $apellido) ?></p>
    <p><strong>Edad:</strong> <?= htmlspecialchars(string: $edad) ?></p>
    <p><strong>Peso:</strong> <?= htmlspecialchars(string: $peso) ?></p>
    <p><strong>Talla:</strong> <?= htmlspecialchars(string: $talla) ?></p>
    <p><strong>IMC calculado con JavaScript:</strong> <?= $imc_js ?></p>
</body>
</html>