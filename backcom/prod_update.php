<?php
 header('Acces-Control-allow-Origin: *');
 header('Acces-Control-allow-Credentials: true');
 header('Acces-control-allow-Methods: PUT,GET,POST,DELETE,OPTIONS');
 header('Acces-Control-allow-Headers:Origin,Content-type,Authorization,accept,x-Requested-with,xsrf-token')
 header('Content-Type:application/json;charset=utf-8');

 $server="localhost";
 $db="bdprocom";
 $dbuser="root";
 $dbpass="";
 
 $con=mysqli_connect($server,$dbuser,$dbpass,$db);
 
 $produit_nom="pp";
 $produit_categorie=2;
 $produit_prix=2500;
 $produit_qte=4;
 
 $obj=json_decode(file_get_contents('php://input'),true);

    


 $mdf="UPDATE `prod` SET `produit_id`='$prod_id',`prod_nom`='$produit_nom',`prod_categorie`='$produit_categorie',`prod_prix`='$produit_prix',`produit_qte`='$produit_qte' WHERE `prod_id`=1 ";

 $con->query($mdf)
?>