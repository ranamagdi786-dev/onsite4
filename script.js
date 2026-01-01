function validation(){
    let name=document.getElementById("name").value;
    let secondname=document.getElementById("secondname").value;
    let email=document.getElementById("email").value;
    let number=document.getElementById("number").value;
    let subject=document.getElementById("subject").value;
    let p1=document.getElementById("p1")
    let p2=document.getElementById("p2")
    let p3=document.getElementById("p3")
    let p4=document.getElementById("p4")
    let p5=document.getElementById("p5")
    if(name=""){
        p1.innerHTML="please inter your first name"
    }
    else if(name.lenght<3){
        p1.innerHTML="your name must be more less 3"
    }
}