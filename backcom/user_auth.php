<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: PUT,GET,POST,DELETE,OPTIONS');
header('Access-Control-Allow-Headers: Origin,Content-Type,Authorization,Accept,X-Requested-With,x-xsrf-token');
header('Content-Type: application/json;charset=utf-8');


include_once'include/constante.php';

$obj=json_decode(file_get_contents('php://input'),true);

$token_ts=$token_php;//$obj['$token_ts']

$server="localhost";
$db="bdprocom";
$dbuser="root";
$dbpass="";
if($token_ts==$token_php){
 
 $con=mysqli_connect($server,$dbuser,$dbpass,$db);
    $user_email=$obj['user_email'];
    $user_password=$obj['user_password'];
    

    
    $req="SELECT * FROM `user` WHERE user_email='$user_email' AND user_password='$user_password'";
  
    $resultat = mysqli_query($con,$req);  
    if(mysqli_num_rows($resultat) > 0){
        //il a des lignes 
        //connexion réssuie

       if($row=mysqli_fetch_object($resultat)){
            $user_type=$row->user_type;
            echo json_encode($user_type);
        }
    
    }
    else{
      //pas lignes   
      echo json_encode($err_con);
    }


} 








else{
    json_encode($err_token);
}



?>