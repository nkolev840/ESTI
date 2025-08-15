const esti = {
	guests: 0,
	aguest: [],
	guestForm: function(n) {
		return '<div id="g'+n+'"><h3>Guest #'+n+'</h3>'
			+ '<div class="container">'
			+ '<div>Name:</div><div><input name="name" class="hp"/></div>'
			+ '<div>Citizenship:</div><div><input name="citizen"/></div>'
			+ '<div>Gender:</div><div><input type="radio" name="gender"> Male <input type="radio" name="gender"> Female</div>'
			+ '<div>Birthday:</div><div><input name="dob" class="date"/></div>'
			+ '<div>Document type:</div><div><select><option>ID card</option><option>Passport</option><option>Driver license</option></select></div>'
			+ '<div>Number:</div><div><input name="docid" class="hp"/></div>'
			+ '</div>'
			+ '</div>';
	},
	guestCntChng: function(obj) {
		if(obj.value == '') return;
		var cnt = parseInt(obj.value),
			o = document.getElementById('guests');
		if(isNaN(cnt)) {
			obj.focus();
			alert("Invalid guests count");
			return;
		}
		this.guests = cnt;
		o.innerHTML = '';
		for(var i=0; i<cnt; i++) o.innerHTML += this.guestForm(1+i);
		o.innerHTML += '<p align="right"><button onclick="return esti.vfy()">Save</button></p>';
 console.log(this.guests);
	},
	vfy: function() {
		alert("vfy() under construction");
		return false;
	},
	test: function() {
		alert('test');
	}
}
