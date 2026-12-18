var saveContactBtn = document.getElementById("saveContactBtn");
var contactForm = document.getElementById("contactForm");

var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailAddressInput = document.getElementById("emailAddress");
var addressInput = document.getElementById("address");
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var isFavoriteInput = document.getElementById("isFavorite");
var isEmergencyInput = document.getElementById("isEmergency");

var rowData = document.getElementById("rowData");
var favoritesList = document.getElementById("favoritesList");
var emergencyList = document.getElementById("emergencyList");

var totalContactsEl = document.getElementById("totalContacts");
var favoritesCountEl = document.getElementById("favoritesCount");
var emergencyCountEl = document.getElementById("emergencyCount");
var contactsCountEl = document.getElementById("contactsCount");
var searchInput = document.getElementById("searchInput");

var contactDataFromLocaclStroge = localStorage.getItem("contactData");
var contactList = [];
var isUpdating = false;

if (contactDataFromLocaclStroge) {
  contactList = JSON.parse(contactDataFromLocaclStroge);
  displayContact();
} else {
  updateCountersAndLists();
}

function saveContact() {
  if (validFullName() && validPhoneNumber() && validEmailAddress()) {
    var contactObject = {
      fullName: fullNameInput.value.trim(),
      phoneNumber: phoneNumberInput.value.trim(),
      emailAddress: emailAddressInput.value.trim(),
      address: addressInput.value.trim(),
      group: groupInput.value,
      notes: notesInput.value.trim(),
      isFavorite: isFavoriteInput ? isFavoriteInput.checked : false,
      isEmergency: isEmergencyInput ? isEmergencyInput.checked : false
    };

    contactList.push(contactObject);
    displayContact();
    localStorage.setItem("contactData", JSON.stringify(contactList));
    clearForm();
    addContactModalInstance.hide();
  }
}

function displayContact() {
  var box = "";
  for (var i = 0; i < contactList.length; i++) {
    var item = contactList[i];
    var initials = getInitials(item.fullName);
    var favIconClass = item.isFavorite ? "fas fa-star text-warning" : "far fa-star";
    var emerIconClass = item.isEmergency ? "fas fa-heart text-danger" : "far fa-heart";

    box += `
      <div class="col-md-6">
        <div class="contact-card">
          <div class="contact-header">
            <div class="contact-avatar bg-danger">
              ${initials}
            </div>
            <div class="contact-info">
              <h4>${item.fullName}</h4>
            </div>
          </div>
          <div class="contact-details">
            <div class="contact-detail phone">
              <i class="fas fa-phone"></i>
              <span>${item.phoneNumber}</span>
            </div>
            <div class="contact-detail email">
              <i class="fas fa-envelope"></i>
              <span>${item.emailAddress}</span>
            </div>
            <div class="contact-detail address">
              <i class="fas fa-map-marker-alt"></i>
              <span>${item.address}</span>
            </div>
          </div>
          <div class="contact-tags">
            <span class="tag other">${item.group || "Other"}</span>
          </div>
          <div class="contact-actions">
            <a href="tel:${item.phoneNumber}" class="contact-action call" title="Call">
              <i class="fas fa-phone"></i>
            </a>
            <a href="mailto:${item.emailAddress}" class="contact-action email" title="Email">
              <i class="fas fa-envelope"></i>
            </a>
            <button onclick="toggleFavorite(${i})" class="contact-action favorite ${item.isFavorite ? "active" : ""}" title="Favorite">
              <i class="${favIconClass}"></i>
            </button>
            <button onclick="toggleEmergency(${i})" class="contact-action emergency ${item.isEmergency ? "active" : ""}" title="Emergency">
              <i class="${emerIconClass}"></i>
            </button>
            <button onclick="readyToUpdate(${i})" class="contact-action" title="Edit">
              <i class="fas fa-edit"></i>
            </button>
            <button onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
              <i class="fas fa-trash"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  rowData.innerHTML = box;
  updateCountersAndLists();
}

function clearForm() {
  fullNameInput.value = "";
  phoneNumberInput.value = "";
  emailAddressInput.value = "";
  addressInput.value = "";
  groupInput.value = "";
  notesInput.value = "";
  if (isFavoriteInput) isFavoriteInput.checked = false;
  if (isEmergencyInput) isEmergencyInput.checked = false;
}

function deleteContact(index) {
  var contactName = contactList[index] ? contactList[index].fullName : "this contact";

  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert deleting " + contactName + "!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!"
  }).then(function (result) {
    if (result.isConfirmed) {
      contactList.splice(index, 1);
      localStorage.setItem("contactData", JSON.stringify(contactList));
      displayContact();

      Swal.fire({
        title: "Deleted!",
        text: "The contact has been deleted.",
        icon: "success"
      });
    }
  });
}

var updatedIndex = 0;
var addContactModalEl = document.getElementById("addContactModal");
var addContactModalInstance = bootstrap.Modal.getOrCreateInstance(addContactModalEl);

function readyToUpdate(index) {
  updatedIndex = index;
  isUpdating = true;

  fullNameInput.value = contactList[index].fullName;
  phoneNumberInput.value = contactList[index].phoneNumber;
  emailAddressInput.value = contactList[index].emailAddress;
  addressInput.value = contactList[index].address;
  groupInput.value = contactList[index].group;
  notesInput.value = contactList[index].notes;
  if (isFavoriteInput) isFavoriteInput.checked = Boolean(contactList[index].isFavorite);
  if (isEmergencyInput) isEmergencyInput.checked = Boolean(contactList[index].isEmergency);

  document.getElementById("saveContactBtn").classList.add("d-none");
  document.getElementById("updateContactBtn").classList.remove("d-none");
  addContactModalInstance.show();
}

function updateContact() {
  if (validFullName() && validPhoneNumber() && validEmailAddress()) {
    var contactObject = {
      fullName: fullNameInput.value.trim(),
      phoneNumber: phoneNumberInput.value.trim(),
      emailAddress: emailAddressInput.value.trim(),
      address: addressInput.value.trim(),
      group: groupInput.value,
      notes: notesInput.value.trim(),
      isFavorite: isFavoriteInput ? isFavoriteInput.checked : false,
      isEmergency: isEmergencyInput ? isEmergencyInput.checked : false
    };

    contactList.splice(updatedIndex, 1, contactObject);
    displayContact();
    localStorage.setItem("contactData", JSON.stringify(contactList));

    isUpdating = false;
    document.getElementById("saveContactBtn").classList.remove("d-none");
    document.getElementById("updateContactBtn").classList.add("d-none");

    clearForm();
    addContactModalInstance.hide();
  }
}

function searchContact() {
  var usertext = searchInput.value.toLowerCase();
  var box = "";

  for (var i = 0; i < contactList.length; i++) {
    var item = contactList[i];
    var initials = getInitials(item.fullName);
    var favIconClass = item.isFavorite ? "fas fa-star text-warning" : "far fa-star";
    var emerIconClass = item.isEmergency ? "fas fa-heart text-danger" : "far fa-heart";
    var nameMatch = item.fullName.toLowerCase().includes(usertext);
    var phoneMatch = item.phoneNumber.toLowerCase().includes(usertext);

    if (nameMatch || phoneMatch) {
      box += `
        <div class="col-md-6">
          <div class="contact-card">
            <div class="contact-header">
              <div class="contact-avatar bg-danger">
                ${initials}
              </div>
              <div class="contact-info">
                <h4>${item.fullName}</h4>
              </div>
            </div>
            <div class="contact-details">
              <div class="contact-detail phone">
                <i class="fas fa-phone"></i>
                <span>${item.phoneNumber}</span>
              </div>
              <div class="contact-detail email">
                <i class="fas fa-envelope"></i>
                <span>${item.emailAddress}</span>
              </div>
              <div class="contact-detail address">
                <i class="fas fa-map-marker-alt"></i>
                <span>${item.address}</span>
              </div>
            </div>
            <div class="contact-tags">
              <span class="tag other">${item.group || "Other"}</span>
            </div>
            <div class="contact-actions">
              <a href="tel:${item.phoneNumber}" class="contact-action call" title="Call">
                <i class="fas fa-phone"></i>
              </a>
              <a href="mailto:${item.emailAddress}" class="contact-action email" title="Email">
                <i class="fas fa-envelope"></i>
              </a>
              <button onclick="toggleFavorite(${i})" class="contact-action favorite ${item.isFavorite ? "active" : ""}" title="Favorite">
                <i class="${favIconClass}"></i>
              </button>
              <button onclick="toggleEmergency(${i})" class="contact-action emergency ${item.isEmergency ? "active" : ""}" title="Emergency">
                <i class="${emerIconClass}"></i>
              </button>
              <button onclick="readyToUpdate(${i})" class="contact-action" title="Edit">
                <i class="fas fa-edit"></i>
              </button>
              <button onclick="deleteContact(${i})" class="contact-action delete" title="Delete">
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }
  }

  rowData.innerHTML = box;
}

searchInput.addEventListener("input", searchContact);

if (contactForm) {
  contactForm.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && e.target.tagName.toLowerCase() !== "textarea") {
      e.preventDefault();
      if (isUpdating) {
        updateContact();
      } else {
        saveContact();
      }
    }
  });
}

var addContactBtn = document.getElementById("addContactBtn");
if (addContactBtn) {
  addContactBtn.addEventListener("click", function () {
    isUpdating = false;
    clearForm();
    document.getElementById("saveContactBtn").classList.remove("d-none");
    document.getElementById("updateContactBtn").classList.add("d-none");
  });
}

function validFullName() {
  var fullNameRegex = /^(?=.{2,30}$)[a-zA-Z\u0600-\u06FF]+(\s+[a-zA-Z\u0600-\u06FF]+)*$/;
  var value = fullNameInput.value.trim();

  if (fullNameRegex.test(value)) {
    fullNameInput.classList.remove("is-invalid");
    fullNameInput.classList.add("is-valid");
    document.getElementById("namemsg").classList.add("d-none");
    return true;
  } else {
    fullNameInput.classList.remove("is-valid");
    fullNameInput.classList.add("is-invalid");
    document.getElementById("namemsg").classList.remove("d-none");
    return false;
  }
}

fullNameInput.addEventListener("input", validFullName);

function validPhoneNumber() {
  var phoneRegex = /^(\+20|0)?1[0125][0-9]{8}$/;
  var value = phoneNumberInput.value.trim();

  if (phoneRegex.test(value)) {
    phoneNumberInput.classList.remove("is-invalid");
    phoneNumberInput.classList.add("is-valid");
    document.getElementById("phonemsg").classList.add("d-none");
    return true;
  } else {
    phoneNumberInput.classList.remove("is-valid");
    phoneNumberInput.classList.add("is-invalid");
    document.getElementById("phonemsg").classList.remove("d-none");
    return false;
  }
}

phoneNumberInput.addEventListener("input", validPhoneNumber);

function validEmailAddress() {
  var emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
  var value = emailAddressInput.value.trim();

  if (emailRegex.test(value)) {
    emailAddressInput.classList.remove("is-invalid");
    emailAddressInput.classList.add("is-valid");
    document.getElementById("emailmsg").classList.add("d-none");
    return true;
  } else {
    emailAddressInput.classList.remove("is-valid");
    emailAddressInput.classList.add("is-invalid");
    document.getElementById("emailmsg").classList.remove("d-none");
    return false;
  }
}

emailAddressInput.addEventListener("input", validEmailAddress);

function toggleFavorite(index) {
  contactList[index].isFavorite = !contactList[index].isFavorite;
  localStorage.setItem("contactData", JSON.stringify(contactList));
  displayContact();
}

function toggleEmergency(index) {
  contactList[index].isEmergency = !contactList[index].isEmergency;
  localStorage.setItem("contactData", JSON.stringify(contactList));
  displayContact();
}

function getInitials(name) {
  if (!name) return "U";
  var parts = name.trim().split(/\s+/);
  return parts[0][0].toUpperCase();
}

function updateCountersAndLists() {
  var favBox = "";
  var emerBox = "";
  var favCount = 0;
  var emerCount = 0;

  for (var i = 0; i < contactList.length; i++) {
    var item = contactList[i];
    var initials = getInitials(item.fullName);

    if (item.isFavorite) {
      favCount++;
      favBox += `
        <div class="d-flex align-items-center justify-content-between p-2 mb-2 rounded-3 bg-light">
          <div class="d-flex align-items-center gap-2">
            <div class="contact-avatar bg-primary text-white d-flex align-items-center justify-content-center rounded-3" style="width: 36px; height: 36px; font-weight: 600;">
              ${initials}
            </div>
            <div>
              <div class="fw-semibold small">${item.fullName}</div>
              <div class="text-muted small">${item.phoneNumber}</div>
            </div>
          </div>
          <a href="tel:${item.phoneNumber}" class="btn btn-sm btn-success rounded-3" title="Call">
            <i class="fas fa-phone"></i>
          </a>
        </div>
      `;
    }

    if (item.isEmergency) {
      emerCount++;
      emerBox += `
        <div class="d-flex align-items-center justify-content-between p-2 mb-2 rounded-3 bg-light">
          <div class="d-flex align-items-center gap-2">
            <div class="contact-avatar bg-primary text-white d-flex align-items-center justify-content-center rounded-3" style="width: 36px; height: 36px; font-weight: 600;">
              ${initials}
            </div>
            <div>
              <div class="fw-semibold small">${item.fullName}</div>
              <div class="text-muted small">${item.phoneNumber}</div>
            </div>
          </div>
          <a href="tel:${item.phoneNumber}" class="btn btn-sm btn-danger rounded-3" title="Emergency Call">
            <i class="fas fa-phone"></i>
          </a>
        </div>
      `;
    }
  }

  if (totalContactsEl) totalContactsEl.textContent = contactList.length;
  if (contactsCountEl) contactsCountEl.textContent = contactList.length;
  if (favoritesCountEl) favoritesCountEl.textContent = favCount;
  if (emergencyCountEl) emergencyCountEl.textContent = emerCount;

  if (favoritesList) {
    favoritesList.innerHTML = favBox || `<p class="text-muted small mb-0">No favorite contacts yet.</p>`;
  }

  if (emergencyList) {
    emergencyList.innerHTML = emerBox || `<p class="text-muted small mb-0">No emergency contacts yet.</p>`;
  }
}