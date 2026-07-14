# Simple Expert System in Python 

def diagnose():
    print("=== Simple Medical Expert System ===")
    print("Answer with yes or no.\n")

    # collect symptoms 
    fever = input("Do you have a fever? ").lower()
    cough = input("Do you have a cough? ").lower()
    rash = input("Do you have a skin rash? ").lower()
    headache = input("Do you have a headache? ").lower()
    nausea = input("Do you have a nausea? ").lower()
    sneezing = input("Are you sneezing? ").lower()
    running_nose  = input("Do you have a running nose? ").lower()

# Inference rules 
if fever == "yes" and 

    diagnosis = "Flu"
elif fever == "yes" and rash == "yes":
    diagnosis = "Measles"
elif headache == "yes" and nausea == "yes":
    diagnosis = "Migraine"
elif sneezing == "yes" and running_nose == "yes":
    diagnosis = "Flu"
elif fever == "yes" and rash == "yes":
    diagnosis = "Common Cold" 
else:
    diagnosis = "Unable to determine th eillness."

    
    # Output result
    print("\n=== Diagnosis Result ===")
    print("Possible condition:", diagnosis)

#Run the expert system 
diagnose()
