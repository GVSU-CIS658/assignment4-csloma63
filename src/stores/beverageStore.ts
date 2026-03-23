import { defineStore } from "pinia";
import temperatures from "../data/temperatures.json";
import bases from "../data/bases.json";
import creamers from "../data/creamers.json";
import syrups from "../data/syrups.json";
import type {
  BaseBeverageType,
  BeverageType,
  CreamerType,
  SyrupType,
} from "../types/beverage";

type BeverageState = {
  temps: string[];
  bases: BaseBeverageType[];
  creamers: CreamerType[];
  syrups: SyrupType[];
  currentTemp: string;
  currentBase: BaseBeverageType;
  currentCreamer: CreamerType;
  currentSyrup: SyrupType;
  beverageName: string;
  beverages: BeverageType[];
};

export const useBeverageStore = defineStore("BeverageStore", {
  state: (): BeverageState => ({
    temps: temperatures,
    bases: bases,
    creamers: creamers,
    syrups: syrups,
    currentTemp: temperatures[0],
    currentBase: bases[0],
    currentCreamer: creamers[0],
    currentSyrup: syrups[0],
    beverageName: "",
    beverages: [],
  }),

actions: {
  makeBeverage() {
    const newBeverage: BeverageType = {
      // Uses the browser crypto API to create a unique id for each beverage.
      id: crypto.randomUUID(),
      name:    this.beverageName.trim() || "Mystery Blend",
      temp:    this.currentTemp,
      base:    this.currentBase,
      syrup:   this.currentSyrup,
      creamer: this.currentCreamer,
    };

    this.beverages.push(newBeverage);
    this.beverageName = "";
  },

  showBeverage(beverage: BeverageType) {
    this.currentTemp    = beverage.temp;
    this.currentBase    = beverage.base;
    this.currentSyrup   = beverage.syrup;
    this.currentCreamer = beverage.creamer;
    this.beverageName   = beverage.name;
  },
},

  persist: true,
 });
