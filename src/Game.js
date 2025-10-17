class Game {
    #username;
    #vida;
    #energia;
    #ki;
    #curar;

    constructor(username) {
        this.#username = username;
        this.#vida = 1000;
        this.#energia = 1000;
        this.#ki = 1000;
        this.#curar = 3;
        this.mostrar_stats();
    }

    mostrar_stats(){
        console.log();
    }

    getUsername(){
        return this.#username;
    }

    getVida(){
        return this.#vida;
    }

    getEnergia(){
        return this.#energia;
    }

    getKi(){
        return this.#ki;
    }

    getSemillas(){
        return this.#curar;
    }

    usar_semilla(player){
        this.#curar = this.#curar - 1 >= 0 ? this.#curar -1 : 0;
        player.regenerar_stats();
    }

    regenerar_stats(){
        this.#vida = 1000;
        this.#energia = 1000;
        this.#ki = 1000;
    }

    cargar(){
        this.#ki = this.#ki + 300 <= 1000 ? this.#ki + 300 : 1000;
        this.#energia = this.#energia + 200 <= 1000 ? this.#energia + 200 : 1000;
    }

    /* metodo encargado de decrementar la vida del jugador */
    decremento_vida(){
        /* se valida que el decremento de vida sea un numero positivo mayor a cero */
        this.#vida = this.#vida - 175 >= 0 ? this.#vida - 175 : 0;
        /* al aplicar el decremento se muestran los stacks actualizados */
        this.mostrar_stats();
    }

    decremento_vida_atk_especial(){
        /* se valida que el decremento de vida sea un numero positivo mayor a cero */
        this.#vida = this.#vida - 400 >= 0 ? this.#vida - 400 : 0;
        /* al aplicar el decremento se muestran los stacks actualizados */
        this.mostrar_stats();
    }
    /* resta energía y ki del personaje que esta atacando y recibe como argumento un objeto correspondiente
    al jugador opuesto, esto para acceder al metodo decremento_vida y reducir sus stacks */
    atk_basico(player){
        this.#energia = this.#energia - 150 >= 0 ? this.#energia - 150 : 0;
        this.#ki = this.#ki - 200 >= 0 ? this.#ki - 200 : 0;
        /* decremento de vida del jugador opuesto */
        player.decremento_vida();
    }

    atk_especial(player){
        this.#energia = this.#energia - 400 >= 0 ? this.#energia - 400 : 0;
        this.#ki = this.#ki - 500 >= 0 ? this.#ki - 500 : 0;
        /* decremento de vida del jugador opuesto */
        player.decremento_vida_atk_especial();
    }

}

export default Game;