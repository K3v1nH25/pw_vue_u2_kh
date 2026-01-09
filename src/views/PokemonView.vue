<template>
  <div>
    <PokemonImagen v-if="mostrar" :pokemonId="pokemonGanador" />
    <PokemonOpciones
      v-on:seleccionado="evaluarGanador($event)"
      :listaPokemons="pokemonArr"
    />
    <button @click="destruir()">Destruir</button>

    <h1 v-show="mostrarMensaje" class="mensaje">
      {{ mensaje }}
    </h1>
  </div>
</template>
 
<script>
import PokemonImagen from "../components/PokemonImagen.vue";
import PokemonOpciones from "../components/PokemonOpciones.vue";
import {
  obtenerVectorPokemonFachada,
  obtenerAleatorioFachada,
} from "../clients/PokemonClient";

export default {
  components: {
    PokemonImagen,
    PokemonOpciones,
  },
  data() {
    return {
      pokemonArr: [],
      pokemonGanador: null,
      mensaje: "",
      mostrarMensaje: false,
      mostrar: true,
    };
  },

  /* Crea el componente*/

  beforeCreate() {
    console.log("beforeCreate: apenas inia la instancia del componente");
  },

  created() {
    console.log(
      "create: primero se ejecuta el data, computed ,methods y watch y una ves que se a ejecutado todo se ejecuta el create"
    );
  },

  /* Monta el componente: cuando se renderiza o visualiza el componente */

  beforeMount(){
    console.log('beforeMount: justo antes del primer render de un elemento HTML')
  },

  mounted() {
    console.log("Componente montado: el componente ya se renderizo");
    this.iniciarJuego();
  },

  /* Actualizacion de un componente*/
  
  beforeUpdate(){
    console.log("beforeUpdate: cuando cambio un data o props y Vue esta por renderizar el cambio")
  },

  updated(){
    console.log("updated: cuando se actulizo tras de la renderizacion")
  },

 
  
  methods: {
    async iniciarJuego() {
      this.pokemonArr = await obtenerVectorPokemonFachada();

      const idAleatorio = obtenerAleatorioFachada(0, 3);
      this.pokemonGanador = this.pokemonArr[idAleatorio].id;
    },
    evaluarGanador(idGanador) {
      console.log("valor recibido desde padre");
      console.log(idGanador);
      if (idGanador === this.pokemonGanador) {
        this.mensaje = "HAS GANADO !";
        this.mostrarMensaje = true;
        console.log("Ganaste");
      } else {
        this.mensaje = "HAS PERDIDO !";
        this.mostrarMensaje = true;
        console.log("Perdiste");
      }
    },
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