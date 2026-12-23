Feature: Optimum Operating Window rows and files

  # Well: Deswanth Well / Deswanth Wellbore / Deswanth Design
  # Navigation: Engineering & Modeling > Drilling Engineering > Optimum Operating Window section
  # The section has an operating window table and one image/PDF uploader, each with its own Rule.
  #   Operating window rows: 2.830 (in) Section tab, because the 6.250 (in) Section table
  #                          currently has no rows to edit.
  #   File upload:           6.250 (in) Section tab.
  # Upload file: testdata/Testing.jpg
  # The Add Row, Copy to Sections and Delete buttons, the Import / Editor toggle and the
  # Mark as Completed toggle are not touched.

  Rule: Operating window rows

    Background:
      Given the user opens Drilling Engineering for Optimum Operating Window
      And the user selects the "2.830 (in) Section" tab for Optimum Operating Window
      And the user expands the Optimum Operating Window panel

    @optimum-operating-window
    Scenario: Edit the Drilling ROP row and save it
      When the user clicks Edit on the "Drilling ROP" operating window
      And the user fills the operating window with units "ft/hr", min "10", max "50" and driver "Sensor"
      And the user saves the operating window
      Then the "Drilling ROP" row shows units "ft/hr", min "10", max "50" and driver "Sensor"

    @optimum-operating-window
    Scenario: Fill all five operating window rows
      When the user edits and saves these operating windows
        | Operating Window     | Units | Min | Max | Driver |
        | Drilling ROP         | ft/hr | 10  | 50  | Sensor |
        | Drilling RPM         | rpm   | 20  | 40  | Sensor |
        | Flow Rate            | gpm   | 30  | 60  | Sensor |
        | Mud Weight Drilling  | ppg   | 40  | 70  | Sensor |
        | WOB                  | klb   | 50  | 80  | Sensor |
      Then the Optimum Operating Window table shows these rows
        | Operating Window     | Units | Min | Max | Driver |
        | Drilling ROP         | ft/hr | 10  | 50  | Sensor |
        | Drilling RPM         | rpm   | 20  | 40  | Sensor |
        | Flow Rate            | gpm   | 30  | 60  | Sensor |
        | Mud Weight Drilling  | ppg   | 40  | 70  | Sensor |
        | WOB                  | klb   | 50  | 80  | Sensor |

  Rule: File upload

    Background:
      Given the user opens Drilling Engineering for Optimum Operating Window
      And the user selects the "6.250 (in) Section" tab for Optimum Operating Window
      And the user expands the Optimum Operating Window panel

    @optimum-operating-window @oow-files
    Scenario: Delete all existing Optimum Operating Window files
      Then the user deletes all existing Optimum Operating Window files

    @optimum-operating-window @oow-files
    Scenario: Upload a file to the Optimum Operating Window panel
      When the user uploads a file to Optimum Operating Window

    @optimum-operating-window @oow-files
    Scenario: Cancel deleting an Optimum Operating Window file
      Then the user cancels the Optimum Operating Window delete action

    @optimum-operating-window @oow-files
    Scenario: Confirm deleting an Optimum Operating Window file
      Then the user confirms the Optimum Operating Window delete action

    @optimum-operating-window @oow-files
    Scenario: Upload a second Optimum Operating Window file
      Then the user uploads a second file to Optimum Operating Window

    @optimum-operating-window @oow-files
    Scenario: Upload an Optimum Operating Window file to Schematic
      Then the user uploads an Optimum Operating Window file to Schematic

    @optimum-operating-window @oow-files
    Scenario: Download the Optimum Operating Window file
      When the user uploads a file to Optimum Operating Window
      Then the user downloads the Optimum Operating Window file

    @optimum-operating-window @oow-files
    Scenario: Cancel overwriting an Optimum Operating Window file
      When the user attempts to overwrite the Optimum Operating Window file
      Then the user cancels the Optimum Operating Window overwrite action

    @optimum-operating-window @oow-files
    Scenario: Overwrite an Optimum Operating Window file
      When the user attempts to overwrite the Optimum Operating Window file
      Then the user overwrites the Optimum Operating Window file

    @optimum-operating-window @oow-files
    Scenario: Rename an Optimum Operating Window file
      When the user clicks the Rename button for the second Optimum Operating Window file to rename it to "TESTING DEMO"
      And the user changes the file name to "TESTING DEMO" in the Rename File dialog
      And the user clicks Save in the Rename File dialog
      Then the Optimum Operating Window file is renamed to "TESTING DEMO"
