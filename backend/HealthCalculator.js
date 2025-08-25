class HealthCalculator {
  //Props
  constructor(weight, height, age = null, gender = null) {
    this.weight = weight; 
    this.height = height; 
    this.age = age;
    this.gender = gender;
  }

  //Method
  calcBMI() {
    if (!this.weight || !this.height) {
      throw new Error("Weight and Height are required");
    } else {
      return this.weight / Math.pow(this.height / 100, 2);
    }
  }

  calcBMR() {
    if (!this.weight || !this.height || !this.age || !this.gender) {
      throw new Error("Weight, Height, Age, Gender are required");
    }
    else {
      if (this.gender === "male") {
        return 10 * this.weight + 6.25 * this.height - 5 * this.age + 5;
      }
      else {
        return 10 * this.weight + 6.25 * this.height - 5 * this.age - 161;
      }
    }
  }
}

module.exports = HealthCalculator;