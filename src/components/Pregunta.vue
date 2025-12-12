<template>
  <div>
    <img v-if="imagen" :src="imagen" alt="no se observa" />
    <div class="oscuro">

    </div>
    <div class="pregunta-container">
      <input v-model="pregunta" type="text" placeholder="Hazme una pregunta" />
      <p>Recuerda terminar con el signo de interrogación (?)</p>
      <h2>{{ pregunta }}</h2>
      <h1>{{ respuesta }}</h1>
    </div>
  </div>
</template>

<script>
import { consumirAPIFacade } from "../clients/YesNoClient.js";
export default {
  data() {
    return {
      pregunta: null,
      respuesta: null,
      imagen: null,
    };
  },
  watch: {
    pregunta(value, oldvalue) {
      if (value.includes("?")) {
        //va a llamar al API
        this.respuesta = 'Pensando'
        this.consumir();
      }
    },
  },
  methods: {
    async consumir() {
      const resp = await consumirAPIFacade();
      console.log("respuesta final");
      console.log(resp);
      console.log(resp.answer);
      this.respuesta = resp.answer;
      this.imagen = resp.image;
    },
  },
};
</script>

<style>
img, .oscuro {
  height: 100vh;
  width: 100vw;
  max-height: 100%;
  max-width: 100%;
  position: fixed;
  left: 0px;
  top: 0px;
}
.pregunta-container {
  position: relative;

  min-height: 100vh; /* altura de toda la pantalla */
  display: flex; /* nos ayuda como poner como una columna*/
  flex-direction: column; /* elementos uno debajo del otro */
  justify-content: center; /* centrado vertical */
  align-items: center; /* centrado horizontal */
  text-align: center; /*alinea al centro al texto*/
}
p,
h1,
h2 {
  color: white;
}

p {
  font-size: 20px;
}

h2 {
  margin-top: 150px;
}

input {
  width: 250px;
  padding: 10px 15px;
  border-radius: 5px;
  border: none;
}

input:focus {
  outline: none; /* Hace que no se marque el el cuadro */
}

.oscuro{
  background-color: rgba(0, 0, 0, 0.4);
 ;
}
</style>