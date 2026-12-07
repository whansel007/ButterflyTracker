<script setup>

import { ref, computed } from 'vue';

const counter = ref(0)

const arr = ["a" , "c", "b"]

arr.sort( (a , b) => {
  if(a > b){
    return 1
  } else if (a < b){
    return -1
  }
  return 0
})

const items = ref([
  { text: "Notebook", checked: false },
  { text: "Jello", checked: true },
  { text: "Spinach", checked: false },
  { text: "Cake", checked: false },
])


function removeItems() {
  // TODO 2: remove the checked items from items (Requirement 2)
  let filtered = items.value.filter( (x) => (x.checked) )
  items.value = filtered
}

const reveal = ref(false)

const limit = ref(null)
const colors = ref(['red', 'blue', 'green', 'yellow', 'purple'])
const visible = computed(() => limit.value > 3 ? 4 : limit.value)

const selectBox = ref([])


const sections = {
g1: 47,
g2: 45,
g3: 49,
}

</script>

<template>

  <div v-for="(x, y, z) of sections" :key="z">
{{ z++ }}. {{ y }} = {{ x }}
</div>

  <div class='container-fluid'>
   <div class='row'>
      <div class='border border-dark col col-md-4'>
         A
      </div>
      <div class='border border-dark col-5'>
         B
      </div>
      <div class='border border-dark col col-md-5'>
         D
      </div>
      <div class='border border-dark col col-md-5 order-md-0'>
         C
      </div>
   </div>
</div>

  <table>
    <thead>
      <tr>
        <th>Hello</th>
        <th>There</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>How</td>
        <td>Are</td>
      </tr>
    </tbody>
  </table>
  {{ arr }}
  <button @click="counter++; reveal = !reveal"> {{ counter }}</button>
<hr>
{{ items }}
<button @click="removeItems">remove</button>
<hr>
  <br>
  <button class="">Hello</button>
  <br>
  <img v-if="reveal" src="https://c.tenor.com/QNPLViwKh-IAAAAC/rick-astley-never-gonna-give-you-up.gif" alt="">

  <br>

  <input type="number" v-model="limit">
  {{ limit }}
  {{ limit > 4 }}
  <div v-for="i in visible" v-bind:key="i">
{{ colors[i] }}
</div>
<hr>
  <div class="container-fluid">
   <div class="row">
      <div class="border border-black col col-md-3">A</div>
      <div class="border border-black col-4 order-md-2">B</div>
      <div class="border border-black col col-lg-6 order-md-1">C</div>
   </div>
</div>
<hr>
<div>
  <span v-for="v in 4" :key="v">
    {{ v }}
  </span>
</div>
<hr>


<header>
<h1>HEADING</h1>
<img src="https://c.tenor.com/QNPLViwKh-IAAAAC/rick-astley-never-gonna-give-you-up.gif">
</header>

<hr>

{{ selectBox }}
<input type="checkbox" :value="'IS1'" v-model="selectBox"> IS1
<input type="checkbox" :value="'IS2'" v-model="selectBox"> IS2
<input type="checkbox" :value="'IS3'" v-model="selectBox"> IS3

<button id="noborders">Hello</button>
</template>

<style scoped>
img{
  width: 150px;
}

header { display: flex}
h1 { display: inline-block;  margin-right: auto; }

#noborders{
  border: none;
  background-color: blue;
  border-radius: 6px;
}

#noborders:hover{
  background-color: green;
}

</style>
