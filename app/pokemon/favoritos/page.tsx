"use client";

import Link from "next/link";
import {useQuery} from "@tanstack/react-query";
import { useEffect, useState } from "react";
import axios from "axios";
import PokemonCard from "./poke_card_favoritos";
import {usePokemons} from "@/app/hooks/usePokemons";

type Pokemon={
	name:string,
	url:string;
};
/*
async function fetchPokemons(): Promise<Pokemon[]>{
	const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
	return res.json();
}*/

export default function FavoritosPage(){
	const {data} = usePokemons();
	
	 return (
		<main style={{ padding: 24 }}>
		<h1>pokemons en favoritos</h1>
		{data && data.length === 0 && <p>No hay ninguno guardado todavia</p>}
      	<ul> 
      		{data?.map((p: Pokemon,index) => (
          		<PokemonCard key={index} name={p.name} url={p.url} />
        	))}
      	</ul>
    	</main>
  	);
}

