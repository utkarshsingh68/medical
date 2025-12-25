"""
Example usage of the Medical Diagnostic Test Assistant
This demonstrates how to use the assistant programmatically.
"""

from medical_test_assistant import DiagnosticTestAssistant


def example_single_test():
    """Example: Explaining a single test"""
    print("\n" + "="*80)
    print("EXAMPLE 1: Single Test Explanation")
    print("="*80)
    
    assistant = DiagnosticTestAssistant()
    result = assistant.explain_tests(['CBC'])
    print(result)


def example_multiple_tests():
    """Example: Explaining multiple tests"""
    print("\n" + "="*80)
    print("EXAMPLE 2: Multiple Tests with Context")
    print("="*80)
    
    assistant = DiagnosticTestAssistant()
    tests = ['Blood Sugar', 'HbA1c', 'Lipid Profile']
    context = "Patient has family history of diabetes and high cholesterol"
    
    result = assistant.explain_tests(tests, context)
    print(result)


def example_list_tests():
    """Example: Listing all available tests"""
    print("\n" + "="*80)
    print("EXAMPLE 3: List All Available Tests")
    print("="*80)
    
    assistant = DiagnosticTestAssistant()
    result = assistant.list_available_tests()
    print(result)


def example_unknown_test():
    """Example: Handling unknown test"""
    print("\n" + "="*80)
    print("EXAMPLE 4: Unknown Test Handling")
    print("="*80)
    
    assistant = DiagnosticTestAssistant()
    result = assistant.explain_tests(['CBC', 'MRI Brain', 'Thyroid'])
    print(result)


def example_programmatic_use():
    """Example: Using the assistant in your own code"""
    print("\n" + "="*80)
    print("EXAMPLE 5: Programmatic Access to Test Information")
    print("="*80)
    
    assistant = DiagnosticTestAssistant()
    
    # Get specific test info
    test_info = assistant.get_test_info('vitamin d')
    
    if test_info:
        print(f"\nTest Name: {test_info['name']}")
        print(f"Urgency: {test_info['urgency']}")
        print(f"Preparation: {test_info['preparation']}")
    else:
        print("Test not found")


if __name__ == "__main__":
    print("\n")
    print("="*80)
    print("MEDICAL TEST ASSISTANT - USAGE EXAMPLES")
    print("="*80)
    print("\nThis file demonstrates various ways to use the assistant.\n")
    
    # Run examples
    example_single_test()
    input("\nPress Enter to continue to next example...")
    
    example_multiple_tests()
    input("\nPress Enter to continue to next example...")
    
    example_list_tests()
    input("\nPress Enter to continue to next example...")
    
    example_unknown_test()
    input("\nPress Enter to continue to next example...")
    
    example_programmatic_use()
    
    print("\n" + "="*80)
    print("Examples completed!")
    print("="*80 + "\n")
