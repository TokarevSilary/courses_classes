import { expect } from "@jest/globals";
import { Character, Bowman, Swordsman, Magician, Daemon, Undead, Zombie } from "../app.js"


test("Name less number error", ()=>{
	const name = "O"
	expect(()=> {
		new Character(name);
	}).toThrow("name error");
});


test("Wrong type", ()=>{
	const type = "something"
	expect(()=> {
		new Character(type);
	}).toThrow("type not valid");
});


test.each([
	["Bowman", Bowman, 25, 25],
  	["Swordsman", Swordsman, 40, 10],
  	["Magician", Magician, 10, 40],
  	["Daemon", Daemon, 10, 40],
  	["Undead", Undead, 25, 25],
  	["Zombie", Zombie, 40, 10],
])("%s character create", (type, Class, attack, defence)=>{
	const result = new Class("Semen");
	expect(result.type).toBe(type);
	expect(result.attack).toBe(attack);
	expect(result.defence).toBe(defence);
});