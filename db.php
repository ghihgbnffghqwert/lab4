<?php

define('DIR', __DIR__);
$conn = new mysqli('localhost', 'root', '', 'site_db');
if ($conn->connect_error) {
    die('Connection failed: ' . $conn->connect_error);
}
$conn->set_charset('utf8mb4');
