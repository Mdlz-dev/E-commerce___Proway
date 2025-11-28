<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: PUT,GET,POST,DELETE,OPTIONS');
header('Access-Control-Allow-Headers: Origin,Content-Type,Authorization,Accept,X-Requested-With,x-xsrf-token');
header('Content-Type: application/json;charset=utf-8');


include_once 'include/constante.php';

$obj=json_decode(file_get_contents('php://input'),true);

$token_ts=$token_php;//$obj['$token_ts'];

$server="localhost";
$db="bdprocom";
$dbuser="root";
$dbpass="";
 

if($token_ts==$token_php){

    
 $con=mysqli_connect($server,$dbuser,$dbpass,$db);

 $user_id=10;//$obj['user_id'];

 $req = "SELECT * FROM `user_infos` WHERE user_infos_user_id='$user_id'";
    
 $resultat = mysqli_query($con,$req);  
    if(mysqli_num_rows($resultat) > 0){
        
        if($row = mysqli_fetch_object($resultat)){
            
            echo json_encode($row);
        }
    }
    else{
        json_encode($err_aucune_infos);
    }
}
else{
    json_encode($err_token);
}

?>