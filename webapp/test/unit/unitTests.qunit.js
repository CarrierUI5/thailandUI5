/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"com/ui5/training/zui5odatacrud/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
