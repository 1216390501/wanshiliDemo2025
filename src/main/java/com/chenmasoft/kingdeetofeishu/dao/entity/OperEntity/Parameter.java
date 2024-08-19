package com.chenmasoft.kingdeetofeishu.dao.entity.OperEntity;

import com.alibaba.fastjson.annotation.JSONField;
import com.baomidou.mybatisplus.annotation.TableField;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Parameter {
    @JSONField(name = "OperationNumber" ,ordinal = 0)
    private String operationNumber;
    @JSONField(name = "OperIdList",ordinal = 1)
    private ArrayList<OperDetail> operDetailList;
}
