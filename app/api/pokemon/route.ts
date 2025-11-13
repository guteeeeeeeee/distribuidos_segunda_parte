import {NextResponse} from "next/server";
import {db} from "@/app/lib/database";

export async function GET(){
	console.log("llego un GET");
	const pokemons_todos = await db.getAll();
	return NextResponse.json(pokemons_todos,{status:200});
}

export async function POST(request:Request){
	//logica para crear el recurso
	const body = await request.json();
	const nuevo_pokemon = await db.create({
		name:body.name,
		url:body.url,
	});
	return NextResponse.json(nuevo_pokemon,{status:201});
}
