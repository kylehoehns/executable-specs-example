# Parking garage

Works out what a driver owes when they leave.

## Language

**Stay**:
The time from a driver's arrival until they pay at the exit.
_Avoid_: Visit, session

**Started hour**:
An hour of a **Stay**, counted from arrival, that has begun but may not be over.
_Avoid_: Full hour, clock hour

**Day**:
24 hours of a **Stay**, counted from arrival rather than midnight.
_Avoid_: Calendar day

**Ticket**:
What a driver takes when they arrive. It records when the **Stay** began.

**Lost ticket**:
A **Ticket** the driver can't show at the exit, so the length of the **Stay** is
unknown.
_Avoid_: Missing ticket, no ticket
