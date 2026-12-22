<?php
// Demo only: contains security flaws on purpose.
$db = new mysqli("localhost", "demo", "", "demo");
$user = $_GET["user"];
$hash = md5($_GET["password"]);
$result = $db->query("SELECT * FROM users WHERE name = '$user' AND password = '$hash'");
if ($result->num_rows > 0) {
    echo "Welcome " . $user;
    header("Location: " . $_GET["next"]);
}
$prefs = unserialize($_COOKIE["prefs"]);
include("pages/" . $_GET["page"]);
