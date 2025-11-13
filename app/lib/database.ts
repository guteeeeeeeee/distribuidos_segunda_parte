import fs from "fs/promises";
import path from "path";

const DB_PATH = path.join(process.cwd(), "database.json");

export interface Pokemon {
  id:int;
  name: string;
  url: string;
}

class Database {
  private async readDB(): Promise<Pokemon[]> {
    try {
      const data = await fs.readFile(DB_PATH, "utf-8");
      return JSON.parse(data);
    } catch (error) {
      // Si el archivo no existe, devolver array vacío
      return [];
    }
  }

  private async writeDB(data: Pokemon[]): Promise<void> {
    await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
  }

  async getAll(): Promise<Pokemon[]> {
    return await this.readDB();
  }
  
  async create(pokemon: Omit<Pokemon, "id">): Promise<Pokemon> {
    const db = await this.readDB();
    
	const ya_existe_pokemon = db.some(
    	(p) => p.name.toLowerCase() === pokemon.name.toLowerCase()
  	);
  	
  	if(ya_existe_pokemon){
  		throw new Error("ya existe");
  	}
  	
  	const newPokemon: Pokemon = {
      id: db.length + 1,
      ...pokemon,
    };

    db.push(newPokemon);
	await this.writeDB(db);

    return newPokemon;
  }

  async getById(id: number): Promise<Pokemon | undefined> {
    const data = await this.readDB();
    return data.find((item) => item.id === id);
  }

  async delete(id: number): Promise<boolean> {
    const data = await this.readDB();
    const initialLength = data.length;
    const filtered = data.filter((item) => item.id !== id);
    
    if (filtered.length === initialLength) {
      return false; // No se encontró el elemento
    }
    
    await this.writeDB(filtered);
    return true;
  }

}

export const db = new Database();

