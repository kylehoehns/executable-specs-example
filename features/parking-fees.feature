Feature: Parking garage fees

  Rule: The first 30 minutes are free

    Scenario Outline: <hours>h <minutes>m costs $<fee>
      Given a driver has parked for <hours> hours and <minutes> minutes
      When they pay at the exit
      Then the fee is $<fee>

      Examples:
        | hours | minutes | fee |
        | 0     | 1       | 0   |
        | 0     | 30      | 0   |

  Rule: After that, each started hour costs $3, counted from arrival

    Scenario Outline: <hours>h <minutes>m costs $<fee>
      Given a driver has parked for <hours> hours and <minutes> minutes
      When they pay at the exit
      Then the fee is $<fee>

      Examples:
        | hours | minutes | fee |
        | 0     | 31      | 3   |
        | 1     | 0       | 3   |
        | 1     | 1       | 6   |
        | 6     | 0       | 18  |

  Rule: No one pays more than $20 for each 24 hours

    Scenario Outline: <hours>h <minutes>m costs $<fee>
      Given a driver has parked for <hours> hours and <minutes> minutes
      When they pay at the exit
      Then the fee is $<fee>

      Examples:
        | hours | minutes | fee |
        | 6     | 1       | 20  |
        | 24    | 0       | 20  |
        | 24    | 1       | 23  |
        | 32    | 0       | 40  |
        | 48    | 0       | 40  |

  Rule: A lost ticket costs a flat $20, however long the stay

    A long stay can cost less with a lost ticket than with one: three days is
    $20 instead of $60. We accept that, because without a ticket we can't tell
    how long the stay was.

    Scenario Outline: <hours>h <minutes>m with a lost ticket costs $<fee>
      Given a driver has parked for <hours> hours and <minutes> minutes
      And they have lost their ticket
      When they pay at the exit
      Then the fee is $<fee>

      Examples:
        | hours | minutes | fee |
        | 0     | 10      | 20  |
        | 3     | 0       | 20  |
        | 72    | 0       | 20  |
