// Update toggle label and user badge
document.getElementById('anonymousToggle').addEventListener('change', function () {
  const isAnon = this.checked;
  document.getElementById('toggleLabel').textContent = isAnon ? 'Anonymous' : 'Verified';
  document.getElementById('userBadge').textContent = isAnon ? 'Anonymous' : 'Verified User';
});

// Scroll to Report Form
function scrollToForm() {
  const form = document.getElementById('report-form');
  if (form) form.scrollIntoView({ behavior: 'smooth' });
}

// Dummy function for search (to implement later)
function searchIssues() {
  const keyword = document.getElementById('searchInput').value.toLowerCase();
  alert(`Search for: ${keyword}`);
  // You can implement actual filtering logic here
}

// Dummy function for "My Reports"
function showMyReports() {
  alert('This would filter or scroll to user-submitted reports.');
}


function trackStatus() {
  // Scroll to status section (create this section in your HTML)
  const statusSection = document.getElementById('status-section');
  if (statusSection) {
    statusSection.scrollIntoView({ behavior: 'smooth' });
  } else {
    alert("Status tracking section coming soon!");
  }
}



// for report js
  // Wait for the DOM to load
  document.addEventListener('DOMContentLoaded', function () {
    const reportBtn = document.getElementById('reportIssueBtn');

    reportBtn.addEventListener('click', function () {
      // Redirect to another page
      window.location.href = 'report.html'; // Make sure this file exists in the same folder
    });
  });

  const statusbtn=document.querySelector('.btn-success');

  function showStatus(){
    alert("Your issue has been reported successfully!");
  }

  statusbtn.addEventListener('click', showStatus);





  // for search in form
  function searchIssues() {
  const input = document.getElementById('searchInput').value.toLowerCase();
  const cards = document.querySelectorAll('.issue-card');

  cards.forEach(card => {
    const title = card.getAttribute('data-title').toLowerCase();
    const description = card.querySelector('.card-text').textContent.toLowerCase();

    if (title.includes(input) || description.includes(input)) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });
}



// navigation bar start

// function getLocation() {
//   if (navigator.geolocation) {
//     navigator.geolocation.getCurrentPosition(
//       function(position) {
//         const latitude = position.coords.latitude;
//         const longitude = position.coords.longitude;

//         // Set the values into the hidden inputs
//         document.getElementById("latitude").value = latitude;
//         document.getElementById("longitude").value = longitude;

//         alert("Location captured: Latitude " + latitude + ", Longitude " + longitude);
//       },
//       function(error) {
//         alert("Error getting location: " + error.message);
//       }
//     );
//   } else {
//     alert("Geolocation is not supported by this browser.");
//   }
// }


// Stores location temporarily for 5 minutes (in sessionStorage)
function getLocation() {
    if (!navigator.geolocation) {
        alert("Geolocation not supported by your browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(
        function (position) {
            const lat = position.coords.latitude;
            const lng = position.coords.longitude;

            // Save temporarily in sessionStorage
            const locationData = {
                lat: lat,
                lng: lng,
                time: Date.now()
            };
            sessionStorage.setItem("userLocation", JSON.stringify(locationData));

            alert("📍 Location saved!\nLat: " + lat + "\nLng: " + lng);
        },
        function (error) {
            alert("❌ Error getting location: " + error.message);
        }
    );
}



function getSavedLocation() {
    const data = sessionStorage.getItem("userLocation");
    if (data) {
        const loc = JSON.parse(data);
        const now = Date.now();
        if (now - loc.time < 5 * 60 * 1000) {
            return loc; // {lat: ..., lng: ..., time: ...}
        }
    }
    return null;
}

