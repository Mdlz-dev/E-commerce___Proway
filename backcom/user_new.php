<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: PUT,GET,POST,DELETE,OPTIONS');
header('Access-Control-Allow-Headers: Origin,Content-Type,Authorization,Accept,X-Requested-With,x-xsrf-token');
header('Content-Type: application/json;charset=utf-8');
  
include_once 'include/constante.php';

$obj=json_decode(file_get_contents('php://input'),true);

$token_ts= $obj['token'];
$server="localhost";
$db="bdprocom";
$dbuser="root";
$dbpass="";
if($token_ts==$token_php){
 
 $con=mysqli_connect($server,$dbuser,$dbpass,$db);
    $user_email=$obj['user_email'];
    $user_password=$obj['user_password'];
    $user_type=$obj['user_type'];
    
    $req="INSERT INTO `user`(`user_email`, `user_password`, `user_type`) VALUES ('$user_email','$user_password','$user_type')";
 
    $insert=$con->query($req);
    
    if($insert==true){
        echo json_encode("ok");
    }
    else{
        echo json_encode($err_new_user);
    }
 
 
} 

else{
    json_encode($err_token);        
}


?>