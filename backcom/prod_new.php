<?php
  header('Access-Control-Allow-Origin: *');
  header('Access-Control-Allow-Credentials: true');
  header('Access-Control-Allow-Methods: PUT,GET,POST,DELETE,OPTIONS');
  header('Access-Control-Allow-Headers: Origin,Content-Type,Authorization,Accept,X-Requested-With,x-xsrf-token');
  header('Content-Type: application/json;charset=utf-8');
 $server="localhost";
 $db="bdprocom";
 $dbuser="root";
 $dbpass="";

 $con=mysqli_connect($server,$dbuser,$dbpass,$db);
 
 $produit_nom="pp";
 $produit_categorie=2;
 $produit_prix=200;
 $produit_qte=2;


 $sql="INSERT INTO `prod`(`prod_nom`, `prod_categorie`, `prod_prix`, `produit_qte`) VALUES ('$produit_nom','$produit_categorie','$produit_prix','$produit_qte')";
 $con->query($sql);


?>