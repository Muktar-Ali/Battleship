const Ship = require('../Ship/ship');

class Gameboard{
    constructor(){
        this.ships = [];
        this.missedAttack = [];
    }
    placeship(ship,[row,col],direction){
        let shipCoordinates = [];
        for (let i = 0; i < ship.length; i++) {
            if(direction ==="horizontal"){
                shipCoordinates.push([row,col + i]);
            }
            else{
                shipCoordinates.push([row + i,col]);

            }
            
        }
        this.ships.push({ship: ship, coordinates: shipCoordinates});
       
    }

    receiveAttack([row,col]){
        let hitShip = false;
        for (let i = 0; i < this.ships.length ; i++) {
            const shipKey = this.ships[i];
            for(let j = 0 ; j< shipKey.coordinates.length; j++ ){
                const shipValue = shipKey.coordinates[j]
                if(shipValue[0] === row && shipValue[1] === col){
                    shipKey.ship.hit();
                    hitShip = true;
                }
            }
            
        }
        if(hitShip == false){
            this.missedAttack.push([row,col]);
        }


    }
    allSunk(){
        if(this.ships.every(shipKey => shipKey.ship.isSunk())){
            return true;
        }
        else{
            return false;
        }
    }
    
   
}
module.exports = Gameboard; 