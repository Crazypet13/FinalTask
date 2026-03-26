    Sorting Validation Logic

The purpose of this validation is to ensure that the application correctly sorts products by price in ascending order when the "Price (low to high)" option is selected.

My approach and reasoning to it:
    1. After applying the sorting option, all product prices are collected from the UI.
    2. The prices are initially retrieved as strings , so they are cleaned and converted into numeric values using parsing.
    3. These numeric values are stored in an array for validation.
    4. A comparison loop is used to verify that each price is less than or equal to the next one in the list.

 Why This Method?
    It validates the UI behavior without modifying the original data.
    Avoids using built-in sorting methods that could mask issues.
    Ensures end-to-end verification of the sorting functionality.