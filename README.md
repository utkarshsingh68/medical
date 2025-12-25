# Medical Diagnostic Test Information Assistant

A patient-friendly tool designed to help people understand diagnostic tests in clear, simple, and non-alarming language.

## Purpose

This assistant helps patients:
- Understand what diagnostic tests are and what they check
- Know why doctors recommend specific tests
- Learn how to prepare for tests
- Understand urgency levels
- Know what results generally indicate (without diagnosing)
- Feel reassured and reduce anxiety about medical tests

## Features

✅ **Plain Language Explanations** - No medical jargon, easy to understand  
✅ **Comprehensive Information** - What, why, preparation, urgency, and results  
✅ **Built-in Test Database** - Common tests pre-loaded  
✅ **Interactive CLI** - Easy command-line interface  
✅ **Multi-test Support** - Explain multiple tests at once  
✅ **Context-Aware** - Add symptoms or doctor's notes for context  
✅ **Safe & Ethical** - Never diagnoses, prescribes, or interprets results medically  

## Installation

### Requirements
- Python 3.7 or higher

### Setup
1. No external dependencies needed - uses only Python standard library
2. Simply download the `medical_test_assistant.py` file
3. Run it!

```bash
python medical_test_assistant.py
```

## Usage

### Interactive Mode

Run the assistant:
```bash
python medical_test_assistant.py
```

Then:
1. Enter test name(s) separated by commas
2. Optionally provide context (symptoms or doctor's notes)
3. View detailed, reassuring explanations

### Example Session

```
Enter test name(s) or command: CBC, Blood Sugar
Optional - Any context? (press Enter to skip): Feeling tired lately

[Detailed explanations displayed for both tests...]
```

### Commands

- `list` - See all available tests in database
- `quit` or `exit` - Exit the program
- Enter test names - Get explanations

## Available Tests

The database includes these common diagnostic tests:

1. Complete Blood Count (CBC)
2. Blood Glucose/Sugar Test
3. Lipid Profile / Cholesterol Test
4. Thyroid Function Test (TSH, T3, T4)
5. Liver Function Test (LFT)
6. Kidney Function Test (Creatinine, BUN)
7. Vitamin D Test
8. Vitamin B12 Test
9. HbA1c (Glycated Hemoglobin)
10. Urine Routine / Urinalysis
11. ECG / EKG (Electrocardiogram)
12. Chest X-Ray
13. Abdominal Ultrasound

## Output Format

For each test, you'll receive:

```
Test Name: [Official test name]
Simple Explanation: [What the test is in plain language]
Why This Test Is Done: [Common reasons doctors order it]
Preparation (If Any): [How to prepare, fasting requirements, etc.]
Urgency Level: [Routine/Important/Time-sensitive]
What the Results Usually Indicate: [General interpretation without diagnosis]
Key Reassurance for the Patient: [Comforting, supportive information]
```

Every response ends with the medical disclaimer.

## Safety & Ethics

This tool strictly follows these rules:
- ❌ Does NOT diagnose any disease or condition
- ❌ Does NOT recommend or prescribe tests
- ❌ Does NOT suggest medications or treatments
- ❌ Does NOT interpret results as medical conclusions
- ✅ Provides educational information only
- ✅ Based on widely accepted medical knowledge
- ✅ Always reminds users to consult healthcare providers

## Extending the Database

You can easily add more tests by editing the `_load_test_database()` method in the code. Each test entry requires:

```python
"test_key": {
    "name": "Official Test Name",
    "simple_explanation": "Plain language explanation",
    "why_done": "Why doctors order this",
    "preparation": "How to prepare",
    "urgency": "Routine/Important/Time-sensitive",
    "results_indicate": "General interpretation",
    "reassurance": "Comforting message"
}
```

## Use Cases

- **Patients**: Understand prescribed tests before appointments
- **Caregivers**: Help family members understand medical tests
- **Health Literacy**: Educational tool for learning about common tests
- **Pre-appointment**: Reduce anxiety by knowing what to expect

## Disclaimer

**This information is for educational purposes only and is not a substitute for professional medical advice. Please consult your healthcare provider for clinical decisions.**

## License

Free to use for educational and personal purposes.

## Contributing

To add more tests or improve explanations:
1. Edit the `_load_test_database()` method
2. Follow the existing format
3. Use simple, reassuring language
4. Ensure accuracy with medical sources

## Support

For questions or suggestions, please refer to widely accepted medical resources or consult healthcare professionals.

---

**Remember**: This tool helps you *understand* tests, not interpret your personal results. Always discuss your results with your doctor.
