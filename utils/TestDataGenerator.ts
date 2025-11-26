/**
 * Test Data Generator
 * Utility class to generate test data for various test scenarios
 */

export class TestDataGenerator {
  /**
   * Generate random checkout information
   */
  static generateCheckoutInfo() {
    return {
      firstName: this.generateRandomName(),
      lastName: this.generateRandomName(),
      postalCode: this.generateRandomZipCode(),
    };
  }

  /**
   * Generate random first/last name
   */
  static generateRandomName(): string {
    const names = [
      'John', 'Jane', 'Michael', 'Sarah', 'David', 'Emily',
      'Robert', 'Lisa', 'William', 'Jennifer', 'James', 'Mary'
    ];
    return names[Math.floor(Math.random() * names.length)];
  }

  /**
   * Generate random US ZIP code
   */
  static generateRandomZipCode(): string {
    return Math.floor(10000 + Math.random() * 90000).toString();
  }

  /**
   * Generate random email
   */
  static generateRandomEmail(): string {
    const domains = ['test.com', 'example.com', 'demo.com'];
    const username = `user${Date.now()}`;
    const domain = domains[Math.floor(Math.random() * domains.length)];
    return `${username}@${domain}`;
  }

  /**
   * Generate random phone number
   */
  static generateRandomPhoneNumber(): string {
    const areaCode = Math.floor(200 + Math.random() * 800);
    const firstPart = Math.floor(100 + Math.random() * 900);
    const secondPart = Math.floor(1000 + Math.random() * 9000);
    return `(${areaCode}) ${firstPart}-${secondPart}`;
  }

  /**
   * Get list of valid usernames for Sauce Demo
   */
  static getValidUsernames(): string[] {
    return [
      'standard_user',
      'problem_user',
      'performance_glitch_user',
    ];
  }

  /**
   * Get password for Sauce Demo
   */
  static getPassword(): string {
    return 'secret_sauce';
  }

  /**
   * Get random valid username
   */
  static getRandomValidUsername(): string {
    const usernames = this.getValidUsernames();
    return usernames[Math.floor(Math.random() * usernames.length)];
  }
}

