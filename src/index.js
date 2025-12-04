import "@css/style.css";
import $ from "jquery";
import Post from "@model/post.js";
import jsonData from "@assets/data.json";
import logo from "@assets/icon-square-big.png";
import xmlData from "@assets/data.xml";
import csvData from "@assets/data.csv";

const post = new Post("Webpack Post Title!", logo);

// console.log("Post to string:", post.toString());
$("pre").html(post.toString());
console.log(jsonData);
console.log(xmlData);
console.log(csvData);