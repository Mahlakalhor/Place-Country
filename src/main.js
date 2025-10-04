import "./style.css";

const btnEl = document.getElementById("Btn");
const countryEl = document.getElementById("countries");
// console.log("countries")

const getCountriesEl = async () => {
  const rest = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,cca3"
  );
  const countries = await rest.json();
  console.log(countries);
  countries.forEach((country) => {
    countryEl.innerHTML += `
    <li class="cursor-pointer flex flex-col shadow rounded-[4px] bg-white text-gray-900 dark:bg-[hsl(209_23%_22%_/1)] dark:text-white hover:scale-105">
          <img class="rounded-[4px] w-[264px] h-[160px] object-cover" src=${country.flags.png} alt="country-image">
          <div class="p-6 gap-2.5 flex flex-col ">
            <div><h1 class="fond-extrabold text-2xl">${country.name.common}</h1></div>
            <div class="flex flex-col" ><span class="font-base font-light">Population:${country.population} </span>
            <span class="font-base font-light">Region:${country.region}</span>
            <span class="font-base font-light">Capital:${country.capital}</span></div>
          </div>
        </li>
    `;
  });
};
getCountriesEl();

btnEl.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
});
