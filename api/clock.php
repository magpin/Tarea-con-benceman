<?php
// Indica que la respuesta será JSON con codificación UTF-8.
header('Content-Type: application/json; charset=utf-8');

// Define la zona horaria base para que la hora sea consistente con Bogotá.
date_default_timezone_set('America/Bogota');

// Lee el formato solicitado desde query string (?format=12 o ?format=24).
// Si no llega ningún valor, usa 24 horas por defecto.
$format = isset($_GET['format']) ? $_GET['format'] : '24';

// Construye la hora según el formato seleccionado:
// - 12 horas con AM/PM
// - 24 horas sin sufijo
if ($format === '12') {
    $time = date('h:i:s A');
} else {
    $time = date('H:i:s');
}

// Devuelve un objeto JSON con la hora actual y el formato aplicado.
echo json_encode([
    'time' => $time,
    'format' => $format,
]);
