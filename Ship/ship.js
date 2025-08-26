const { is } = require("@babel/types");


class Ship{
    
    constructor(length){
        this.length = length;
        this.hitCount = 0;
       
    }
  
    hit(){
        this.hitCount +=1;
        return this.hitCount;
    
    }
    isSunk(){
        if (this.length == this.hitCount){
            return true;
        }
        else{
            return false;
        }
    }
}


module.exports = Ship; 