<template>
  <div>
    <PokemonImagen :pokemonId="pokemonGanador" />
    <PokemonOpciones v-on:seleccionado="evaluarGanador($event)" :listaPokemons="pokemonArr" />
    <h1 v-show="mostrarMensaje" class="mensaje">
      {{ mensaje }}
    </h1>
  </div>
</template>
 
<script>
import PokemonImagen from "../components/PokemonImagen.vue";
import PokemonOpciones from "../components/PokemonOpciones.vue";
import { obtenerVectorPokemonFachada, obtenerAleatorioFachada } from "../clients/PokemonClient";

export default {
  components: {
    PokemonImagen,
    PokemonOpciones,
  },
  data() {
    return {
      pokemonArr: [],
      pokemonGanador: null,
      mensaje: '',
      mostrarMensaje: false,
    };
  },
  mounted() {
    console.log("Componente montado");
    this.iniciarJuego();
  },
  methods: {
    async iniciarJuego() {
      this.pokemonArr = await obtenerVectorPokemonFachada();

      const idAleatorio = obtenerAleatorioFachada(0, 3);
      this.pokemonGanador = this.pokemonArr[idAleatorio].id;
    },
    evaluarGanador(idGanador){
      console.log('valor recibido desde padre');
      console.log(idGanador);
      if(idGanador === this.pokemonGanador){
        this.mensaje = 'HAS GANADO !';
        this.mostrarMensaje = true;
        console.log('Ganaste');
      }else{
        this.mensaje = 'HAS PERDIDO !';
        this.mostrarMensaje = true;
        console.log('Perdiste');
      }
    }
  },
};
</script>
 
<style>
.mensaje {
  margin-top: 20px;
  font-size: 40px;
  font-weight: bold;
  text-align: center;
  color: #333;
}
</style>