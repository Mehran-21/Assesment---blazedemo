# BlazeDemo Flight Purchase Automation

This project automates the flight purchase process on the BlazeDemo website using Cypress.

## Prerequisites

Make sure you have **Node.js** and **npm** installed on your machine. You can download Node.js [here](https://nodejs.org/).

## Setup and Installation

1. **Clone the repository**:
   - First, clone the repository to your local machine:
     ```bash
     git clone https://github.com/your-username/blazedemo-automation.git
     cd blazedemo-automation
     ```

2. **Install dependencies**:
   - Run the following command to install all required packages:
     ```bash
     npm install
     ```

## Running the Tests

1. **Open Cypress Test Runner**:
   - You can open the Cypress GUI and run the tests interactively:
     ```bash
     npx cypress open
     ```
   - This will open the Cypress Test Runner, where you can select and run individual tests.

2. **Run tests in headless mode**:
   - To run the tests in headless mode (without the UI), you can run:
     ```bash
     npx cypress run
     ```

## Test Scenarios

The tests are divided into the following scenarios:

1. **Scenario 1**: Boston → Berlin, flight #2
2. **Scenario 2**: Random cities and flight
3. **Scenario 3**: Invalid test (Boston → Boston, flight 1)
4. **Scenario 4**: Invalid flight sequence (flight 0)
5. **Scenario 5**: São Paulo → Dublin, flight #3

## Contributing

Feel free to fork this repository, make improvements, and submit pull requests. Contributions are welcome!

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
