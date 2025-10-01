class calculator
{
    constructor()
    {
        this.displayval="";
        this.input1="";
        this.input2="";
        this.operator="";
    }
     
    Display()
    {
      let display=document.getElementById("display");
      display.value=this.displayval;
    }

    getnum(usernum)
    {
       
        if(usernum === "." && this.displayval.includes(".")) {
            return; 
        }

        this.displayval+=usernum;
        this.Display();
    }

    setoperator(oper)
    {
        
        if(this.displayval==="") {
            alert("Enter a number first");
            return;
        }

        if(this.operator!=="")   
            this.calcul();

        this.input1=parseFloat(this.displayval);

     
        if(isNaN(this.input1)) {
            alert("Invalid number");
            return;
        }

        this.operator=oper;
        this.displayval="";
    }

    calcul()
    {
        
        if(this.operator==="" || this.displayval==="") {
            alert("Incomplete expression");
            return;
        }

        this.input2=parseFloat(this.displayval);

       
        if(isNaN(this.input2)) {
            alert("Invalid number");
            return;
        }

        
        if(this.operator==='/' && this.input2===0) {
            alert("Cannot divide by zero");
            this.clear();
            return;
        }

        switch(this.operator)
        {
          case '+':
              this.displayval=this.input1+this.input2;
              break;
          case '-':
              this.displayval=this.input1-this.input2;
              break;
          case '*':
              this.displayval=this.input1*this.input2;
              break;
          case '/':
              this.displayval=this.input1/this.input2;
              break;
          default:
              alert("Operator symbol invalid");
              break;
        }

        this.input1=this.displayval;
        this.input2="";
        this.operator="";
        this.Display();
    }

    clear()
    {
      this.displayval="";
      this.input1="";
      this.input2="";
      this.operator="";
      this.Display();
    }
}

let calc=new calculator();
