sap.ui.define([
  //  "sap/ui/core/mvc/Controller",
     "com/ui5/training/zui5odatacrud/controller/BaseController",
    "sap/ui/core/Fragment"
],
    function (BaseController, Fragment) {
        "use strict";

        return BaseController.extend("com.ui5.training.zui5odatacrud.controller.Home", {
            onInit: function () {
//DEmo
var a, b;
            },

            onPressEdit: function (oEvent) {
                var oSource = oEvent.getSource(),
                    oContext = oSource.getBindingContext(),
                    oSelectedObj = oContext.getObject();
                this._clearModel(oSelectedObj);

            },

            onPressCreate: function () {
                var oPayload = {
                    "Customer": "",
                    "SoId": "",
                    "OrderDate": new Date()
                };
                this._clearModel(oPayload);
            },

            onPressFragClose: function () {
                this._oDialog.close();
            },

            _clearModel: function (oData) {
                this.getView().getModel("mModel").setData(oData);
                this._openFragment();
                this.getView().getModel("mModel").refresh(true);
            },
            _openFragment: function () {
                if (!this._oDialog) {
                    Fragment.load({
                        name: "com.ui5.training.zui5odatacrud.view.fragments.Form",
                        controller: this
                    }).then(function (oDialog) {
                        this._oDialog = oDialog;
                        this.getView().addDependent(this._oDialog);
                        this._oDialog.open();
                    }.bind(this));
                } else {
                    this._oDialog.open();
                }
            },

            onPressSave: function () {
                debugger;
                var oPayload = this.getView().getModel("mModel").getData();
                this.getOwnerComponent().getModel().create("/SO_HeaderSet", oPayload, {
                    success: function (oData, oResponse) {
                        debugger;
                        sap.m.MessageBox.success("Created Successfully!");
                        this._refreshTable();

                    }.bind(this),
                    error: function (oError) {
                        debugger;
                    }.bind(this)
                });
            },

            onPressUpdate: function () {
                debugger;
                var oPayload = this.getView().getModel("mModel").getData();
                this.getOwnerComponent().getModel().update("/SO_HeaderSet('" + oPayload.SoId + "')", oPayload, {
                    method: "PUT",
                    success: function (oData, oResponse) {
                        debugger;
                        sap.m.MessageBox.success("Updated Successfully!");
                        this._refreshTable();
                    }.bind(this),
                    error: function (oError) {
                        debugger;
                    }.bind(this)
                });
            },
            _refreshTable: function () {
                this.getView().byId("idSmartTable").rebindTable();
                this.onPressFragClose();
            },

            onPressDelete: function (oEvent) {
                var oSource = oEvent.getSource(),
                    sPath = oSource.getBindingContext().getPath();
                debugger;

                this.getOwnerComponent().getModel().remove(sPath, {
                    success: function (oData, oResponse) {
                        debugger;
                        sap.m.MessageBox.success("Deleted Successfully!");
                        this._refreshTable();
                    }.bind(this),
                    error: function (oError) {
                        debugger;
                    }.bind(this)
                });
            },

					onTableItemPress:function(oEvent){
                     var  oSelectedObj = oEvent.getParameter('listItem').getBindingContext().getObject();
                        this.getRouter().navTo("detailView",
                            {
                                 salesOrder : oSelectedObj.SoId
                            }
                        );
                    }

        });
    });
