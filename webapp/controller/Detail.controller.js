sap.ui.define([
    // "sap/ui/core/mvc/Controller",
    "com/ui5/training/zui5odatacrud/controller/BaseController",
    "sap/ui/core/Fragment"
],
    function (BaseController, Fragment) {
        "use strict";

        return BaseController.extend("com.ui5.training.zui5odatacrud.controller.Detail", {

            onInit: function () {debugger;
                var oRouter = this.getRouter();
                oRouter.getRoute("detailView").attachPatternMatched(this.onObjectMatched, this);
            },

            onObjectMatched: function (oEvent) {debugger;
                var sSoID = oEvent.getParameter("arguments").salesOrder; debugger;
                this.getView().byId("idObjHeader").setTitle(sSoID);
            }


        });
    });