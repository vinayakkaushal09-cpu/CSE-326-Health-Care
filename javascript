// Starter array of healthcare facility objects
    const facilities = [
      { name: "City Care Clinic", category: "Clinic", location: "Model Town, Block A", hours: "8:00 AM - 8:00 PM", phone: "9876543210", status: "Verified" },
      { name: "Metro Diagnostic Lab", category: "Lab", location: "Civil Lines, 2nd Floor", hours: "7:00 AM - 9:00 PM", phone: "9811223344", status: "Verified" },
      { name: "HealthPlus Pharmacy", category: "Pharmacy", location: "Market Square, Shop 12", hours: "Open 24 Hours", phone: "9822334455", status: "Pending" },
      { name: "Hope Support Center", category: "Support", location: "Green Park, Lane 4", hours: "9:00 AM - 6:00 PM", phone: "9833445566", status: "Verified" }
    ];

    // 1. Display matching facilities in cards and comparison table
    function showList() {
      let searchName = document.getElementById("searchName").value;
      let cat = document.getElementById("catFilter").value;
      let status = document.getElementById("statusFilter").value;

      // Explain selected category using switch statement
      let note = "";
      switch (cat) {
        case "Clinic": note = "Showing Clinics for doctor checkups and consultations."; break;
        case "Lab": note = "Showing Diagnostic Labs for blood tests and scans."; break;
        case "Pharmacy": note = "Showing Pharmacies for medicines and medical supplies."; break;
        case "Support": note = "Showing Support Centers for counseling and therapy."; break;
        default: note = "Showing all healthcare facility categories.";
      }
      document.getElementById("catNote").innerHTML = note;

      let cardsHtml = "";
      let tableHtml = "";

      for (let i = 0; i < facilities.length; i++) {
        let f = facilities[i];
        let nameMatch = (searchName === "" || f.name === searchName);
        let catMatch = (cat === "All" || f.category === cat);
        let statusMatch = (status === "All" || f.status === status);

        if (nameMatch && catMatch && statusMatch) {
          let badge = "";
          let verifyBtn = "";
          if (f.status === "Verified") {
            badge = "<mark>Verified</mark>";
          } else {
            badge = "<em>Pending</em>";
            verifyBtn = ' <button type="button" onclick="verifyFacility(' + i + ')">Verify</button>';
          }

          cardsHtml += '<article class="card">' +
            '<h3>' + f.name + '</h3>' +
            '<p><strong>Category:</strong> ' + f.category + ' | <strong>Status:</strong> ' + badge + verifyBtn + '</p>' +
            '<p><strong>Location:</strong> ' + f.location + ' | <strong>Hours:</strong> ' + f.hours + '</p>' +
            '<p><strong>Contact:</strong> <a href="tel:' + f.phone + '">' + f.phone + '</a></p>' +
            '</article>';

          tableHtml += '<tr>' +
            '<td>' + f.name + '</td>' +
            '<td>' + f.category + '</td>' +
            '<td>' + f.location + '</td>' +
            '<td>' + f.hours + '</td>' +
            '<td><a href="tel:' + f.phone + '">' + f.phone + '</a></td>' +
            '<td>' + badge + '</td>' +
            '</tr>';
        }
      }

      if (cardsHtml === "") {
        cardsHtml = "<p>No matching facilities found.</p>";
        tableHtml = '<tr><td colspan="6">No matching facilities found.</td></tr>';
      }

      document.getElementById("cards").innerHTML = cardsHtml;
      document.getElementById("tableBody").innerHTML = tableHtml;
    }

    // 2. Reset all search and filter inputs
    function resetFilter() {
      document.getElementById("searchName").value = "";
      document.getElementById("catFilter").value = "All";
      document.getElementById("statusFilter").value = "All";
      showList();
    }

    // 3. Change a Pending facility status to Verified
    function verifyFacility(index) {
      facilities[index].status = "Verified";
      showList();
    }

    // 4. Add a new user feedback card
    function addFeedback() {
      let name = document.getElementById("fbName").value;
      let rate = document.getElementById("fbRate").value;
      let comment = document.getElementById("fbComment").value;

      if (name === "" || comment === "") {
        document.getElementById("fbMsg").innerHTML = "<strong>Please enter your name and comment.</strong>";
      } else {
        let newCard = '<article class="card"><strong>' + name + '</strong> (Rating: ' + rate + '/5)<p>' + comment + '</p></article>';
        document.getElementById("fbList").innerHTML = newCard + document.getElementById("fbList").innerHTML;
        document.getElementById("fbMsg").innerHTML = "Thank you! Your feedback has been added.";
        document.getElementById("fbName").value = "";
        document.getElementById("fbComment").value = "";
      }
    }

    // 5. Add a new facility from the Admin form
    function addFacility() {
      let name = document.getElementById("newName").value;
      let category = document.getElementById("newCat").value;
      let location = document.getElementById("newLoc").value;
      let hours = document.getElementById("newHours").value;
      let phone = document.getElementById("newPhone").value;
      let status = document.getElementById("newStatus").value;

      if (name === "" || location === "" || hours === "" || phone === "") {
        document.getElementById("adminMsg").innerHTML = "<strong>Please fill in all fields before adding.</strong>";
      } else {
        facilities[facilities.length] = { name: name, category: category, location: location, hours: hours, phone: phone, status: status };
        document.getElementById("nameList").innerHTML += '<option value="' + name + '">';
        document.getElementById("adminMsg").innerHTML = "Facility added successfully: " + name;
        document.getElementById("newName").value = "";
        document.getElementById("newLoc").value = "";
        document.getElementById("newHours").value = "";
        document.getElementById("newPhone").value = "";
        showList();
      }
    }

    // Load all 4 starter facilities immediately on page load
    showList();
