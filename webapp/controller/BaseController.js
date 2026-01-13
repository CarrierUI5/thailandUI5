sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/core/routing/History"
],
    function (Controller, History) {
        "use strict";

        return Controller.extend("com.ui5.training.zui5odatacrud.BaseController", {

           getRouter: function () {
                return this.getOwnerComponent().getRouter();
            },

            onNavBack: function () {
                const oHistory = History.getInstance();
                const sPreviousHash = oHistory.getPreviousHash();

                if (sPreviousHash !== undefined) {
                    window.history.go(-1);
                } else {
                    const oRouter = this.getRouter();
                    oRouter.navTo("TargetHome", {}, true);
                }
            }

        });
    });