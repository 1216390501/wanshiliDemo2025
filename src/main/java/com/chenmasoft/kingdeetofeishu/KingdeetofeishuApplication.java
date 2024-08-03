package com.chenmasoft.kingdeetofeishu;

import de.codecentric.boot.admin.server.config.EnableAdminServer;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;
import org.springframework.context.ConfigurableApplicationContext;

@SpringBootApplication(exclude = DataSourceAutoConfiguration.class)
@EnableAdminServer
public class KingdeetofeishuApplication {

    public static void main(String[] args) {
        SpringApplication.run(KingdeetofeishuApplication.class, args);
    }


}
