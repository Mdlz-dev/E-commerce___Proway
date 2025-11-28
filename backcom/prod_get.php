<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Credentials: true');
header('Access-Control-Allow-Methods: PUT,GET,POST,DELETE,OPTIONS');
header('Access-Control-Allow-Headers: Origin,Content-Type,Authorization,Accept,X-Requested-With,x-xsrf-token');
header('Content-Type: application/json;charset=utf-8');


include_once'include/constante.php';

//$obj=json_decode(file_get_contents('php://input'),true);

$token_ts=$token_php;//$obj['$token_ts']

$server="localhost";
$db="bdprocom";
$dbuser="root";
$dbpass="";
if(//$token_ts 
    $token_php==$token_php){
 
 $con=mysqli_connect($server,$dbuser,$dbpass,$db);
    
    

    
    $req="SELECT * FROM `produit_details`";
  
    $resultat = mysqli_query($con,$req);
    
    $produits = array();

    if(mysqli_num_rows($resultat) > 0){
       while($row=mysqli_fetch_object($resultat)){
            $produits[]=$row;
        }
    
    }
    echo json_encode($produits);
    


} 








else{
    json_encode($err_token);
    
}



?>