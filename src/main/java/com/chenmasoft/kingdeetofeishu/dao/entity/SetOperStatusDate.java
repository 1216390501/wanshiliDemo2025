package com.chenmasoft.kingdeetofeishu.dao.entity;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Data;

@Data
public class SetOperStatusDate {
    @JsonProperty("operationNumber")
    private String OperationNumber;
    @JsonProperty("operPkId")
    private String OperPkId;
    @JsonProperty("operDetailId")
    private String OperDetailId;


}
