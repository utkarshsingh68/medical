"""
Medical Diagnostic Test Information Assistant
A patient-friendly tool to understand diagnostic tests in clear, simple language.
"""

import json
from typing import Dict, List, Optional


class DiagnosticTestAssistant:
    """Assistant to help patients understand diagnostic tests."""
    
    def __init__(self):
        self.tests_database = self._load_test_database()
        self.disclaimer = (
            "\n" + "="*80 + "\n"
            "This information is for educational purposes only and is not a substitute\n"
            "for professional medical advice. Please consult your healthcare provider\n"
            "for clinical decisions.\n"
            + "="*80
        )
    
    def _load_test_database(self) -> Dict:
        """Load common diagnostic tests information."""
        return {
            "cbc": {
                "name": "Complete Blood Count (CBC)",
                "simple_explanation": "A blood test that counts different types of cells in your blood - red cells, white cells, and platelets.",
                "why_done": "Doctors use this to check your overall health, detect infections, anemia, or blood disorders. It's one of the most common routine tests.",
                "preparation": "Usually no special preparation needed. You can eat and drink normally unless your doctor says otherwise.",
                "urgency": "Routine",
                "results_indicate": "Normal results mean your blood cell counts are in healthy ranges. Abnormal results might show infection, anemia, or need for further tests.",
                "reassurance": "This is a very common, simple blood test. Most people get this regularly. A single abnormal result doesn't mean something serious - many factors can affect blood counts."
            },
            "blood sugar": {
                "name": "Blood Glucose/Sugar Test",
                "simple_explanation": "A test that measures the amount of sugar (glucose) in your blood.",
                "why_done": "Checks how your body handles sugar. Used to screen for or monitor diabetes, and sometimes done as part of routine health checks.",
                "preparation": "Fasting test: Don't eat or drink (except water) for 8-12 hours before. Random test: No preparation needed. Follow your doctor's specific instructions.",
                "urgency": "Routine (Important if diabetic)",
                "results_indicate": "Normal means your blood sugar is in healthy range. High levels might suggest diabetes or prediabetes. Low levels could indicate other conditions.",
                "reassurance": "This is one of the most common tests done worldwide. Even if results are high, lifestyle changes and treatment work very well for most people."
            },
            "lipid profile": {
                "name": "Lipid Profile / Cholesterol Test",
                "simple_explanation": "A blood test that measures fats in your blood, including good and bad cholesterol and triglycerides.",
                "why_done": "Helps assess your risk for heart disease and stroke. Commonly done as part of routine health checkups, especially after age 40.",
                "preparation": "Usually requires fasting for 9-12 hours (only water allowed). Some newer tests don't require fasting - check with your doctor.",
                "urgency": "Routine",
                "results_indicate": "Results show if your cholesterol levels are healthy. High 'bad' cholesterol or low 'good' cholesterol may increase heart disease risk.",
                "reassurance": "High cholesterol is very common and manageable through diet, exercise, and if needed, medication. Early detection is excellent for prevention."
            },
            "thyroid": {
                "name": "Thyroid Function Test (TSH, T3, T4)",
                "simple_explanation": "Blood tests that check how well your thyroid gland is working. The thyroid controls your body's energy use and metabolism.",
                "why_done": "Done when you have symptoms like fatigue, weight changes, mood changes, or as a routine screening. Checks if your thyroid is overactive or underactive.",
                "preparation": "No special preparation needed. Take medications as usual unless your doctor advises otherwise.",
                "urgency": "Routine (Important if symptomatic)",
                "results_indicate": "Normal means your thyroid is functioning well. Abnormal results may indicate overactive or underactive thyroid, both very treatable conditions.",
                "reassurance": "Thyroid problems are incredibly common, especially in women. They're highly treatable with simple medication, and most people live completely normal lives."
            },
            "liver function": {
                "name": "Liver Function Test (LFT)",
                "simple_explanation": "A group of blood tests that check how well your liver is working and if there's any liver damage.",
                "why_done": "Used to detect liver disease, monitor liver health, check medication effects on the liver, or as part of routine health assessment.",
                "preparation": "Usually no fasting required, but some doctors prefer it. Avoid alcohol for 24 hours before the test.",
                "urgency": "Routine (Important if symptomatic)",
                "results_indicate": "Normal results mean your liver is functioning well. Abnormal results might indicate liver inflammation, damage, or other conditions requiring further evaluation.",
                "reassurance": "The liver is very resilient and can heal itself in many cases. Abnormal results don't always mean serious disease - they guide your doctor to help you."
            },
            "kidney function": {
                "name": "Kidney Function Test (Creatinine, BUN)",
                "simple_explanation": "Blood tests that check how well your kidneys are filtering waste from your blood.",
                "why_done": "Used to detect kidney problems, monitor chronic conditions like diabetes or high blood pressure, or check medication effects.",
                "preparation": "No special preparation usually needed. Drink water normally and avoid excessive meat intake the day before.",
                "urgency": "Routine (Important if chronic conditions exist)",
                "results_indicate": "Normal results mean your kidneys are filtering properly. Abnormal results might suggest kidney stress or disease, requiring further evaluation.",
                "reassurance": "Early detection of kidney issues allows for effective management. Many kidney conditions can be managed well with diet, medication, and lifestyle changes."
            },
            "vitamin d": {
                "name": "Vitamin D Test",
                "simple_explanation": "A blood test that measures the level of Vitamin D in your body. Vitamin D is important for bone health and immunity.",
                "why_done": "Done when you have bone problems, muscle weakness, fatigue, or as routine screening, especially if you have limited sun exposure.",
                "preparation": "No special preparation needed. You can eat and drink normally.",
                "urgency": "Routine",
                "results_indicate": "Normal means you have adequate Vitamin D. Low levels are very common and easily treated with supplements and sun exposure.",
                "reassurance": "Vitamin D deficiency is extremely common worldwide and is one of the easiest nutritional deficiencies to correct with simple supplements."
            },
            "vitamin b12": {
                "name": "Vitamin B12 Test",
                "simple_explanation": "A blood test that checks the level of Vitamin B12 in your blood. B12 is essential for nerve function and blood cell production.",
                "why_done": "Done if you have fatigue, weakness, numbness, or are vegetarian/vegan. Also checked in people with digestive issues.",
                "preparation": "No fasting needed. However, avoid B12 supplements for a few days before the test if possible (check with your doctor).",
                "urgency": "Routine",
                "results_indicate": "Normal means adequate B12. Low levels can cause fatigue and nerve problems, but are easily treated with supplements or injections.",
                "reassurance": "B12 deficiency is common, especially in vegetarians and older adults. It responds very well to treatment, and symptoms improve within weeks."
            },
            "hba1c": {
                "name": "HbA1c (Glycated Hemoglobin)",
                "simple_explanation": "A blood test that shows your average blood sugar level over the past 2-3 months.",
                "why_done": "Used to diagnose diabetes, prediabetes, or monitor blood sugar control in people with diabetes.",
                "preparation": "No fasting required - this test can be done any time of day.",
                "urgency": "Routine (Important for diabetics)",
                "results_indicate": "Normal (<5.7%) means good sugar control. 5.7-6.4% suggests prediabetes. 6.5% or higher may indicate diabetes.",
                "reassurance": "This test gives a complete picture of your sugar control. If high, lifestyle changes and medication work extremely well. Regular monitoring helps prevent complications."
            },
            "urine routine": {
                "name": "Urine Routine / Urinalysis",
                "simple_explanation": "A test that examines your urine to check for infections, kidney problems, diabetes, and other conditions.",
                "why_done": "Done to detect urinary tract infections, kidney disease, diabetes, or as part of routine health checkups.",
                "preparation": "Collect first morning urine if possible. Clean the genital area before collecting. Collect midstream urine in a clean container.",
                "urgency": "Routine (Important if symptomatic)",
                "results_indicate": "Normal means no infection or abnormalities detected. Abnormal results might show infection, blood, protein, or sugar requiring further evaluation.",
                "reassurance": "This is a very simple, non-invasive test. Urinary infections are common and easily treated. Most abnormalities are minor and treatable."
            },
            "ecg": {
                "name": "ECG / EKG (Electrocardiogram)",
                "simple_explanation": "A quick, painless test that records the electrical activity of your heart using stickers placed on your chest.",
                "why_done": "Checks heart rhythm, detects heart problems, evaluates chest pain, or done before surgery as a routine precaution.",
                "preparation": "No fasting needed. Wear comfortable clothing. Avoid oily lotions on chest. Mention any medications you're taking.",
                "urgency": "Routine (Time-sensitive if chest pain)",
                "results_indicate": "Normal means your heart's electrical activity is regular. Abnormal results might show rhythm issues, past heart damage, or need for further tests.",
                "reassurance": "This is a completely painless, safe test that takes only a few minutes. Many minor ECG changes are normal variations and not concerning."
            },
            "chest xray": {
                "name": "Chest X-Ray",
                "simple_explanation": "An imaging test that takes pictures of your chest, including lungs, heart, and chest bones, using very low radiation.",
                "why_done": "Used to check for lung infections, heart size, chest injuries, or as routine screening before surgery or for certain jobs.",
                "preparation": "No special preparation. Remove jewelry and metal objects. Wear simple clothing. Inform if pregnant.",
                "urgency": "Routine (Important if respiratory symptoms)",
                "results_indicate": "Normal means clear lungs and normal heart size. Abnormal results might show infections, fluid, or other findings requiring follow-up.",
                "reassurance": "This is one of the oldest, safest imaging tests. Radiation exposure is minimal - less than a day's natural background radiation."
            },
            "ultrasound abdomen": {
                "name": "Abdominal Ultrasound",
                "simple_explanation": "A painless imaging test that uses sound waves (like sonar) to create pictures of organs in your belly.",
                "why_done": "Examines liver, gallbladder, kidneys, pancreas, and spleen. Used for abdominal pain, checking organ size, or detecting stones.",
                "preparation": "Usually requires fasting for 6-8 hours. Drink water as instructed. Wear comfortable loose clothing.",
                "urgency": "Routine (Important if symptomatic)",
                "results_indicate": "Normal means organs look healthy in size and structure. Abnormal findings might show stones, cysts, or enlarged organs needing further evaluation.",
                "reassurance": "This is completely safe with no radiation. The gel might feel cold, but the test is painless. Many findings like simple cysts are very common and harmless."
            }
        }
    
    def get_test_info(self, test_name: str) -> Optional[Dict]:
        """Get information about a specific test."""
        # Normalize the test name
        test_key = test_name.lower().strip()
        
        # Try exact match first
        if test_key in self.tests_database:
            return self.tests_database[test_key]
        
        # Try partial match
        for key, value in self.tests_database.items():
            if test_key in key or test_key in value["name"].lower():
                return value
        
        return None
    
    def format_test_info(self, test_info: Dict) -> str:
        """Format test information in the required structure."""
        output = "\n" + "="*80 + "\n"
        output += f"Test Name: {test_info['name']}\n\n"
        output += f"Simple Explanation:\n{test_info['simple_explanation']}\n\n"
        output += f"Why This Test Is Done:\n{test_info['why_done']}\n\n"
        output += f"Preparation (If Any):\n{test_info['preparation']}\n\n"
        output += f"Urgency Level: {test_info['urgency']}\n\n"
        output += f"What the Results Usually Indicate:\n{test_info['results_indicate']}\n\n"
        output += f"Key Reassurance for the Patient:\n{test_info['reassurance']}\n"
        output += "="*80
        return output
    
    def explain_tests(self, test_names: List[str], context: str = "") -> str:
        """Explain one or more diagnostic tests."""
        output = ""
        
        if context:
            output += f"\nContext: {context}\n"
        
        found_tests = []
        not_found = []
        
        for test_name in test_names:
            test_info = self.get_test_info(test_name)
            if test_info:
                found_tests.append(test_info)
            else:
                not_found.append(test_name)
        
        # Display found tests
        for test_info in found_tests:
            output += self.format_test_info(test_info)
            output += "\n"
        
        # Mention not found tests
        if not_found:
            output += "\n" + "="*80 + "\n"
            output += "Tests not in database:\n"
            for test in not_found:
                output += f"- {test}\n"
            output += "\nPlease provide more details or check the test name spelling.\n"
            output += "="*80 + "\n"
        
        # Add disclaimer
        output += self.disclaimer
        
        return output
    
    def list_available_tests(self) -> str:
        """List all available tests in the database."""
        output = "\n" + "="*80 + "\n"
        output += "Available Diagnostic Tests in Database:\n"
        output += "="*80 + "\n\n"
        
        for i, (key, value) in enumerate(self.tests_database.items(), 1):
            output += f"{i}. {value['name']}\n"
        
        output += "\n" + "="*80 + "\n"
        return output


def main():
    """Main interactive function."""
    assistant = DiagnosticTestAssistant()
    
    print("\n" + "="*80)
    print("MEDICAL DIAGNOSTIC TEST INFORMATION ASSISTANT")
    print("="*80)
    print("\nWelcome! I'm here to help you understand diagnostic tests in simple,")
    print("clear language. I can explain what tests check, why they're done, and")
    print("what to expect - all in a reassuring, non-medical way.")
    print("\nCommands:")
    print("- Type test names separated by commas (e.g., 'CBC, Blood Sugar')")
    print("- Type 'list' to see all available tests")
    print("- Type 'quit' or 'exit' to leave")
    print("="*80 + "\n")
    
    while True:
        user_input = input("Enter test name(s) or command: ").strip()
        
        if not user_input:
            continue
        
        if user_input.lower() in ['quit', 'exit', 'q']:
            print("\nThank you for using the Medical Test Assistant. Stay healthy!")
            break
        
        if user_input.lower() == 'list':
            print(assistant.list_available_tests())
            continue
        
        # Ask for optional context
        context_input = input("Optional - Any context? (symptoms/doctor's note, or press Enter to skip): ").strip()
        
        # Parse test names
        test_names = [name.strip() for name in user_input.split(',')]
        
        # Get and display explanations
        result = assistant.explain_tests(test_names, context_input)
        print(result)
        print("\n")


if __name__ == "__main__":
    main()
